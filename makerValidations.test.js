import { describe, expect, it } from 'vitest'
import { documentValidations } from '../js/maker.js'

describe('documentValidations', () => {
  it('uses field details, evidence, confidence, and structured dates/numbers', () => {
    const validations = documentValidations([
      {
        fieldKey: 'visual_checks.customer_signature',
        aiConfidence: 81,
        details: { evidence: 'Signature is present.' },
      },
      {
        fieldKey: 'fields.customer_signature_date',
        aiConfidence: 80,
        details: { iso_date: '2026-05-13' },
      },
      {
        fieldKey: 'fields.processing_fee_amount',
        aiConfidence: 50,
        details: { numeric: '2500.00' },
      },
      {
        fieldKey: 'fields.customer_name',
        aiConfidence: 49,
        details: { evidence: 'Name was not found.' },
      },
      { fieldKey: 'fields.no_details', aiConfidence: 100, details: null },
    ])

    expect(validations).toEqual([
      { label: 'Signature is present.', status: 'fail', score: 81, value: undefined },
      { label: 'Name was not found.', status: 'fail', score: 49, value: undefined },
      { label: 'Customer Signature Date', status: 'warn', score: 80, value: '2026-05-13' },
      { label: 'Processing Fee Amount', status: 'warn', score: 50, value: '2500.00' },
    ])
  })

  it('uses a warning status when confidence is missing', () => {
    expect(documentValidations([
      { fieldKey: 'fields.review', details: { selected: true } },
    ])).toEqual([
      { label: 'Review', status: 'warn', score: null, value: undefined },
    ])
  })

  it('fails absent values regardless of confidence or missing details', () => {
    expect(documentValidations([
      { fieldKey: 'fields.customer_name', aiValue: 'ABSENT', aiConfidence: 99 },
      { fieldKey: 'fields.emirates_id', aiValue: 'NOT_FOUND', aiConfidence: 100, details: null },
      { fieldKey: 'fields.signature_date', aiValue: 'BLANK', aiConfidence: 98, details: {} },
    ])).toEqual([
      { label: 'Customer Name was not found.', status: 'fail', score: 99, value: undefined },
      { label: 'Emirates Id was not found.', status: 'fail', score: 100, value: undefined },
      { label: 'Signature Date was not found.', status: 'fail', score: 98, value: undefined },
    ])
  })
})
