const saveSettingMetafield = async (store, generalSettings, designSettings) => {
  const settingsPayload = {
    general: generalSettings,
    design: designSettings,
  };

  const metafieldPayload = {
    metafield: {
      namespace: 'product_option',
      key: 'global_settings',
      type: 'json',
      value: JSON.stringify(settingsPayload),
    },
  };

  const response = await fetch(
    `https://${store.store_url}/admin/api/2023-10/metafields.json`,
    {
      method: 'POST',
      headers: {
        'X-Shopify-Access-Token': store.access_token,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(metafieldPayload),
    }
  );

  const json = await response.json();
  console.log("Setting Metafield Save Response:", json);
  return json;
};

export {saveSettingMetafield };