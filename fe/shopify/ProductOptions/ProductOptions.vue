<template>
  <div ref="root" :style="wrapperStyle">
    <div class="product-options" :style="productOptionsStyle">
      <div v-for="opt in optionSet.values" :key="opt.id" class="form-group" :ref="`opt-group-${opt.id}`">
        <PreviewInput :option="opt" v-model="opt.value" :design="setting.design" :id="'opt-' + opt.id"
          :error="errors[opt.id]"
          @changeInput="(val) => {
            console.log(JSON.stringify(val));
            opt.value = val
            clearError(opt.id)
            syncHiddenInputsRaf()
          }" />
      </div>
    </div>
  </div>
</template>


<script>
import PreviewInput from '@/components/Preview/PreviewInput.vue';
export default {
  components: { PreviewInput },
  data: () => ({
    optionSet: {},
    setting: {},
    formEl: null,
    _raf: 0,
    errors: {},
  }),
  computed: {
    wrapperStyle() {
      if (!this.setting.general) return {};
      return {
        textAlign: this.setting.general.alignment.toLowerCase(),
      };
    },
    productOptionsStyle() {
      if (!this.setting.general || !this.setting.general.limitHeight) return {};
      return {
        maxHeight: `${this.setting.general.widgetHeight}px`,
        overflowY: 'auto',
      };
    }
  },
  mounted() {
    let optionSets = global_option_set;

    const now = Date.now();
    optionSets = optionSets.sort((a, b) => {
      const diffA = Math.abs(now - new Date(a.createdAt).getTime());
      const diffB = Math.abs(now - new Date(b.createdAt).getTime());
      return diffA - diffB; // nhỏ hơn => gần hơn
    })
    this.optionSet = optionSets[0];
    this.setting = global_settings;

    this.formEl = this.$refs.root?.closest('form') ||
      document.querySelector('form[action*="/cart/add"]') ||
      document.querySelector('product-form form');

    this.ensureHiddenInputs();
    this.syncHiddenInputs();

    // keep inputs after theme rerenders
    document.addEventListener('shopify:section:load', this.onSectionChange);
    document.addEventListener('shopify:section:unload', this.onSectionChange);

    // patch fetch once to inject properties for JSON-based add-to-cart
    this.patchFetchOnce();
  },
  beforeDestroy() {
    document.removeEventListener('shopify:section:load', this.onSectionChange);
    document.removeEventListener('shopify:section:unload', this.onSectionChange);
    if (this._raf) cancelAnimationFrame(this._raf);
  },
  methods: {
    clearError(optionId) {
      if (this.errors[optionId]) {
        this.$delete(this.errors, optionId);
      }
    },

    scrollToFirstError() {
      if (!this.setting.general.autoScroll || !Object.keys(this.errors).length) return;
      const firstErrorId = Object.keys(this.errors)[0];
      const refName = `opt-group-${firstErrorId}`;
      const el = this.$refs[refName]?.[0];
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    },

    onSectionChange() {
      // form might be replaced
      this.formEl = this.$refs.root?.closest('form') ||
        document.querySelector('form[action*="/cart/add"]') ||
        document.querySelector('product-form form');
      this.ensureHiddenInputs();
      this.syncHiddenInputs();
    },

    ensureHiddenInputs() {
      if (!this.formEl) return;
      (this.optionSet.values || []).forEach(opt => {
        const sel = `input[type="hidden"][data-ns-opt-id="${opt.id}"]`;
        let hidden = this.formEl.querySelector(sel);
        if (!hidden) {
          hidden = document.createElement('input');
          hidden.type = 'hidden';
          hidden.setAttribute('data-ns-opt-id', String(opt.id));

          hidden.name = `properties[${opt.label}]`;
          hidden.value = opt.value ?? '';
          this.formEl.appendChild(hidden);
        } else {
          const desired = `properties[${opt.label}]`;
          if (hidden.name !== desired) hidden.name = desired;
        }
      });
    },

    syncHiddenInputs() {
      if (!this.formEl) return;
      (this.optionSet.values || []).forEach(opt => {
        const hidden = this.formEl.querySelector(
          `input[type="hidden"][data-ns-opt-id="${opt.id}"]`
        );
        if (hidden) hidden.value = (opt.value ?? '').toString();
      });
    },

    syncHiddenInputsRaf() {
      if (this._raf) cancelAnimationFrame(this._raf);
      this._raf = requestAnimationFrame(() => {
        this.ensureHiddenInputs();
        this.syncHiddenInputs();
      });
    },

    buildProperties() {
      const props = {};
        (this.optionSet.values || []).forEach(opt => {
          props[opt.label] = (opt.value ?? '').toString();
        });
      return props;
    },

    validate() {
      const newErrors = {};
      for (const opt of this.optionSet.values) {
        if (opt.required && !opt.value) {
          newErrors[opt.id] = 'This field is required';
        }
      }
      this.errors = newErrors;
      return Object.keys(newErrors).length === 0;
    },

    patchFetchOnce() {
      if (window.__nsPvFetchPatched) return;
      const getProps = () => this.buildProperties();
      const origFetch = window.fetch;
      const self = this;

      function getContentType(h) {
        if (!h) return '';
        try {
          if (typeof h.get === 'function') return h.get('Content-Type') || h.get('content-type') || '';
          return h['Content-Type'] || h['content-type'] || '';
        } catch { return ''; }
      }

      window.fetch = async (input, init) => {
        try {
          const url = typeof input === 'string' ? input : input?.url || '';
          const isAdd =
            /\/cart\/add(\.js)?(\?.*)?$/i.test(url);

          if (isAdd) {
            if (!self.validate()) {
              self.$nextTick(() => {
                self.scrollToFirstError();
              });
              // Prevent the fetch call
              return new Response(JSON.stringify({ error: 'Validation failed' }), { status: 400 });
            }

            const props = getProps();
            if (props && Object.keys(props).length) {
              // Normalize to (url, init)
              let reqInit = init ? { ...init } : {};
              let method = (reqInit.method || 'GET').toUpperCase();
              let headers = new Headers(reqInit.headers || {});
              let ct = getContentType(headers);

              // If passed a Request object, try to clone essentials
              if (input instanceof Request) {
                method = input.method || method;
                headers = new Headers(input.headers || headers);
                ct = getContentType(headers);
                if (!reqInit.body && method !== 'GET' && method !== 'HEAD') {
                  try { reqInit.body = await input.clone().text(); } catch { }
                }
                input = input.url; // convert to string URL for simpler handling
              }

              // Inject properties by body type
              if (reqInit.body instanceof FormData) {
                Object.entries(props).forEach(([k, v]) => {
                  reqInit.body.set(`properties[${k}]`, v ?? '');
                });
              } else if (reqInit.body instanceof URLSearchParams) {
                Object.entries(props).forEach(([k, v]) => {
                  reqInit.body.set(`properties[${k}]`, v ?? '');
                });
              } else if (typeof reqInit.body === 'string' && /json/i.test(ct)) {
                try {
                  const data = JSON.parse(reqInit.body || '{}');
                  data.properties = { ...(data.properties || {}), ...props };
                  reqInit.body = JSON.stringify(data);
                } catch {
                  // fall back: convert to FormData
                  const fd = new FormData();
                  fd.append('id', this.formEl?.querySelector('[name="id"]')?.value || '');
                  Object.entries(props).forEach(([k, v]) => fd.append(`properties[${k}]`, v ?? ''));
                  reqInit.body = fd;
                  headers.delete('Content-Type'); // let browser set boundary
                }
              } else if (!reqInit.body && this.formEl) {
                // Theme might call fetch with no body but method POST & form submit handled elsewhere.
                // Build a fresh FormData from form to guarantee properties are present.
                const fd = new FormData(this.formEl);
                Object.entries(props).forEach(([k, v]) => fd.set(`properties[${k}]`, v ?? ''));
                reqInit.method = 'POST';
                reqInit.body = fd;
                headers.delete('Content-Type');
              }

              reqInit.headers = headers;
              const response = await origFetch(input, reqInit);
              if (!response.ok && response.status === 422) {
                const errorData = await response.json();
                if (errorData.description) {
                  const newErrors = {};
                  for (const [key, value] of Object.entries(errorData.description)) {
                    const option = self.optionSet.values.find(o => o.label === key);
                    if (option) {
                      newErrors[option.id] = value;
                    }
                  }
                  self.errors = newErrors;
                  self.$nextTick(() => {
                    self.scrollToFirstError();
                  });
                }
              }
              return response;
            }
          }
        } catch (e) {
          // swallow patch errors, proceed with original fetch
          // console.warn('ns patch error', e);
        }
        return origFetch(input, init);
      };

      window.__nsPvFetchPatched = true;
    },
  },
};
</script>

<style>
.form-group {
  margin-bottom: 16px;
}
</style>
