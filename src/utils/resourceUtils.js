export const getItemId = (item) => item?.id ?? item?._id ?? item?.uuid ?? item?.code;

export const createEmptyFormData = (fields) =>
  fields.reduce((acc, field) => {
    acc[field.name] = '';
    return acc;
  }, {});

export const normalizeFormData = (formData, fields) => {
  const normalized = {};

  fields.forEach((field) => {
    const value = formData[field.name];

    if (field.type === 'number') {
      normalized[field.name] = value === '' ? '' : Number(value);
      return;
    }

    normalized[field.name] = value;
  });

  return normalized;
};
