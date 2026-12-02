# FinFlow Eligibility Form Test Plan

## Application Overview

Comprehensive functional, validation, and boundary test scenarios for the FinFlow customer eligibility form. Each scenario assumes a fresh form state. PAN and date of birth are visibly required by observed validation; the UI also shows employment type, gender, and preferred communication options. No age eligibility or salary thresholds are stated in the interface, so this plan tests format and data validity without inventing business cutoffs. Exploration found that an impossible date (31/02/2000) and an unselected employment type could advance; these are captured as regression/requirement-clarification cases.

## Test Scenarios

### 1. Customer eligibility form

**Seed:** `tests/seed.spec.ts`

#### 1.1. Submit a valid salaried customer profile

**File:** `tests/eligibility/valid-salaried-customer.spec.ts`

**Steps:**
  1. Precondition: start at the customer eligibility form in a fresh authenticated QA session (mobile verification completed using the environment's approved test flow).
    - expect: The form shows PAN Number, Date of Birth (DD/MM/YYYY), Employment Type, Gender, Preferred Communication, and Check Eligibility.
  2. Enter PAN ABCDE1234F and date of birth 15/06/1990; select Salaried and Male; leave Preferred Communication unselected.
    - expect: The values are accepted without validation errors.
  3. Click Check Eligibility.
    - expect: The form advances to the customized loan offer/next eligibility step.
    - expect: The result is based on the submitted identity data; no specific approval amount or eligibility outcome is asserted because no business thresholds are provided.

#### 1.2. Reject a missing PAN

**File:** `tests/eligibility/missing-pan.spec.ts`

**Steps:**
  1. Precondition: start with a fresh form. Enter date of birth 15/06/1990 and select Salaried and Male, leaving PAN empty.
    - expect: All other supplied values remain available for correction.
  2. Click Check Eligibility.
    - expect: Submission is blocked and the user remains on the form.
    - expect: A clear PAN-required or valid-PAN message is shown; no loan offer is displayed.

#### 1.3. Reject a missing date of birth

**File:** `tests/eligibility/missing-dob.spec.ts`

**Steps:**
  1. Precondition: start with a fresh form. Enter PAN ABCDE1234F and select Salaried and Male, leaving date of birth empty.
    - expect: All other supplied values remain available for correction.
  2. Click Check Eligibility.
    - expect: Submission is blocked and the user remains on the form.
    - expect: A clear date-of-birth-required message is shown; no loan offer is displayed.

#### 1.4. Reject submission when PAN and date of birth are both missing

**File:** `tests/eligibility/missing-pan-and-dob.spec.ts`

**Steps:**
  1. Precondition: start with a fresh form and leave PAN and date of birth empty.
    - expect: The form is in its initial state.
  2. Click Check Eligibility.
    - expect: Submission is blocked, with actionable validation feedback for the missing PAN and date of birth.
    - expect: No loan offer is displayed.

#### 1.5. Reject malformed PAN values

**File:** `tests/eligibility/invalid-pan-formats.spec.ts`

**Steps:**
  1. Precondition: start with a fresh form and enter a valid date of birth, Salaried employment, and Male gender.
    - expect: The other valid values do not mask PAN errors.
  2. Try each invalid PAN in an independent fresh run: ABCDE12345 (wrong final character), ABCD1234EF (wrong character positions), ABCDE123F (too short), ABCDE1234FF (too long), and ABCDE12@4F (invalid character).
    - expect: Each malformed value is rejected with a clear PAN-format validation message.
    - expect: The user remains on the form and no loan offer is shown.

#### 1.6. Handle PAN case and surrounding whitespace consistently

**File:** `tests/eligibility/pan-case-and-whitespace.spec.ts`

**Steps:**
  1. Precondition: start with a fresh form and provide otherwise valid eligibility data.
    - expect: The form is ready for submission.
  2. Test a lowercase PAN (abcde1234f), then in a separate run test a valid PAN surrounded by leading/trailing spaces.
    - expect: The application either normalizes these inputs consistently to the valid PAN format or rejects them with a clear validation message; it must not silently submit a malformed PAN.
    - expect: The accepted normalization policy is consistent between validation and submitted data.

#### 1.7. Reject malformed and impossible dates of birth

**File:** `tests/eligibility/dob-format-and-calendar-validity.spec.ts`

**Steps:**
  1. Precondition: start with a fresh form and enter PAN ABCDE1234F plus Salaried employment and Male gender.
    - expect: The form is ready to test date validation.
  2. In separate runs enter 1/2/1990 (not zero-padded DD/MM/YYYY), 31/02/2000 (impossible date), 00/12/1990, and 15/13/1990; submit each.
    - expect: Each invalid date is rejected; submission remains on the form with a clear date validation message.
    - expect: An impossible calendar date must not advance to a loan offer.

#### 1.8. Validate date-of-birth calendar boundaries

**File:** `tests/eligibility/dob-boundaries.spec.ts`

**Steps:**
  1. Precondition: start with a fresh form for each date and enter valid PAN, Salaried employment, and Male gender.
    - expect: Each run begins from a clean form.
  2. Test a valid leap-day date (29/02/2000), an invalid leap-day date (29/02/2001), month/day transitions (30/04/1990 and 31/04/1990), and a future date relative to the test execution date.
    - expect: Real calendar dates are accepted by date validation and impossible dates are rejected.
    - expect: A future date of birth is rejected.
    - expect: No minimum or maximum age is asserted unless a product eligibility rule is provided; age-related rejection thresholds require an approved requirement.

#### 1.9. Select salaried employment and each available gender option

**File:** `tests/eligibility/salaried-option-and-gender.spec.ts`

**Steps:**
  1. Precondition: use a fresh form for each run; enter valid PAN and date of birth.
    - expect: Employment Type offers Salaried, Self-Employed, Business Owner, and Freelancer; Gender offers Male, Female, and Other.
  2. Select Salaried and, across independent runs, select Male, Female, and Other; submit each with no preferred communication selected.
    - expect: Each visible gender option can be selected and retained.
    - expect: The valid profile proceeds to the next eligibility step.
    - expect: No gender-based difference in validation or flow occurs.

#### 1.10. Verify whether employment type is mandatory

**File:** `tests/eligibility/employment-requiredness.spec.ts`

**Steps:**
  1. Precondition: begin with a fresh form and enter valid PAN and date of birth; leave Employment Type at Select Employment Type and select a gender.
    - expect: The form clearly indicates whether employment selection is required.
  2. Click Check Eligibility.
    - expect: If employment is specified as mandatory by product requirements, submission is blocked with a clear employment-type message; otherwise, the UI's documented optional-field behavior is honored.
    - expect: Record and resolve the requirement before treating acceptance without employment as correct.

#### 1.11. Verify preferred communication selection behavior

**File:** `tests/eligibility/communication-preferences.spec.ts`

**Steps:**
  1. Precondition: begin with a fresh form and valid PAN, date of birth, employment type Salaried, and gender.
    - expect: Preferred Communication exposes Email, WhatsApp, SMS, and Call checkboxes.
  2. Submit once with no communication selected, once with each single option selected, and once with multiple options selected.
    - expect: Every option can be selected independently and multiple options can be selected together.
    - expect: Submission behavior for no selection matches the documented requirement; the observed UI accepted an empty preference selection, so treat it as optional unless product requirements say otherwise.

#### 1.12. Choose a date using the calendar picker

**File:** `tests/eligibility/dob-calendar-picker.spec.ts`

**Steps:**
  1. Precondition: start with a fresh eligibility form.
    - expect: The date input shows the DD/MM/YYYY format hint and an Open Calendar Picker control.
  2. Open the calendar, choose a valid date, and submit with valid PAN and Salaried employment.
    - expect: The chosen date is populated in DD/MM/YYYY format and passes date validation.
    - expect: The user can complete the form without conflicting manual-entry and picker values.
