interface FileValidationRule {
  maxSize?: number; // in bytes
  allowedTypes?: string[]; // array of MIME types
}

interface ValidationRule extends FileValidationRule {
  required?: boolean;
  pattern?: RegExp;
  message?: string;
}

interface ValidationRules {
  [key: string]: ValidationRule[];
}

const validateField = (
  fieldName: string,
  value: any,
  rules: ValidationRules
): string[] => {
  const fieldRules = rules[fieldName];
  const fieldErrors: string[] = [];


  fieldRules.forEach((rule) => {
    // General validation rules
    if (rule.required && (!value || (typeof value === 'string' && !value.trim()))) {
      fieldErrors.push(rule.message || 'This field is required');
    }
    if (rule.pattern && typeof value === 'string' && !rule.pattern.test(value)) {
      fieldErrors.push(rule.message || 'Invalid input');
    }

    // File validation rules
    if (value instanceof File) {
      if (rule.maxSize && value.size > rule.maxSize) {
        fieldErrors.push(rule.message || `File size should be less than ${rule.maxSize / 1024 / 1024}MB`);
      }
      if (rule.allowedTypes && !rule.allowedTypes.includes(value.type)) {
        fieldErrors.push(rule.message || `File type should be one of: ${rule.allowedTypes.join(', ')}`);
      }
    }
  });

  return fieldErrors;
};

const validateForm = (
  data: Record<string, any>,
  rules: ValidationRules
): Record<string, string> => {
  const errors: Record<string, string> = {};

  Object.keys(rules)?.forEach((fieldName) => {
    const fieldErrors = validateField(fieldName, data[fieldName], rules);
    if (fieldErrors.length > 0) {
      errors[fieldName] = fieldErrors[0];
    }
  });

  return errors;
};

export { validateField, validateForm };
