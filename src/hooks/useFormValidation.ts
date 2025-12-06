import { useState, useCallback } from 'react'

export interface ValidationRule {
  required?: boolean
  minLength?: number
  maxLength?: number
  pattern?: RegExp
  message: string
}

export interface FieldConfig {
  name: string
  rules: ValidationRule[]
}

export interface FormErrors {
  [key: string]: string | undefined
}

export function useFormValidation<T extends Record<string, string>>(
  initialValues: T,
  fieldConfigs: FieldConfig[]
) {
  const [values, setValues] = useState<T>(initialValues)
  const [errors, setErrors] = useState<FormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const validateField = useCallback((name: string, value: string): string | undefined => {
    const config = fieldConfigs.find(f => f.name === name)
    if (!config) return undefined

    for (const rule of config.rules) {
      if (rule.required && !value.trim()) {
        return rule.message
      }
      if (rule.minLength && value.length < rule.minLength) {
        return rule.message
      }
      if (rule.maxLength && value.length > rule.maxLength) {
        return rule.message
      }
      if (rule.pattern && !rule.pattern.test(value)) {
        return rule.message
      }
    }
    return undefined
  }, [fieldConfigs])

  const validateAll = useCallback((): boolean => {
    const newErrors: FormErrors = {}
    let isValid = true

    fieldConfigs.forEach(config => {
      const error = validateField(config.name, values[config.name] || '')
      if (error) {
        newErrors[config.name] = error
        isValid = false
      }
    })

    setErrors(newErrors)
    return isValid
  }, [fieldConfigs, validateField, values])

  const handleChange = useCallback((name: keyof T, value: string) => {
    setValues(prev => ({ ...prev, [name]: value }))
    // Clear error when user starts typing
    if (errors[name as string]) {
      setErrors(prev => ({ ...prev, [name]: undefined }))
    }
  }, [errors])

  const handleSubmit = useCallback(async (
    onSubmit: (values: T) => Promise<void>
  ) => {
    setIsSubmitting(true)
    setIsSuccess(false)

    if (validateAll()) {
      try {
        await onSubmit(values)
        setIsSuccess(true)
        setValues(initialValues)
      } catch {
        // Handle error
      }
    }

    setIsSubmitting(false)
  }, [validateAll, values, initialValues])

  const reset = useCallback(() => {
    setValues(initialValues)
    setErrors({})
    setIsSuccess(false)
  }, [initialValues])

  return {
    values,
    errors,
    isSubmitting,
    isSuccess,
    handleChange,
    handleSubmit,
    validateAll,
    reset,
  }
}
