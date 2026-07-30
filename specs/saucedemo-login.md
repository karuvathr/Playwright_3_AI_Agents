# Test Plan: SauceDemo Login

**Target:** https://www.saucedemo.com
**Seed:** tests/seed.spec.ts
**Date:** 2026-07-29

## Overview
This plan covers the SauceDemo login experience for valid and invalid credentials. It validates successful sign-in, account lockout handling, and form-level validation for empty username and password fields.

## Preconditions
- The SauceDemo application is reachable at https://www.saucedemo.com.
- The browser is opened on the login page.
- The default password for all test users is secret_sauce.

## Scenarios

### Scenario 1.1 — Standard user logs in successfully
- **Priority:** P0
- **Tags:** @smoke @regression
- **Preconditions:** The user is on the SauceDemo login page.
- **Steps:**
  1. Enter standard_user in the Username field — expected: the username is accepted in the form.
  2. Enter secret_sauce in the Password field — expected: the password is accepted in the form.
  3. Click the Login button — expected: the user is redirected to the inventory page and the app shows the products catalog.
- **Assertions:**
  - The inventory page is visible after login.
  - The products catalog is displayed.
- **Edge cases considered:**
  - The user is not already authenticated.
  - The credentials are valid and match the app’s accepted test user list.

### Scenario 1.2 — Locked-out user shows the correct error
- **Priority:** P0
- **Tags:** @regression
- **Preconditions:** The user is on the SauceDemo login page.
- **Steps:**
  1. Enter locked_out_user in the Username field — expected: the username is accepted in the form.
  2. Enter secret_sauce in the Password field — expected: the password is accepted in the form.
  3. Click the Login button — expected: the app displays a login error message for a locked account.
- **Assertions:**
  - An error message appears indicating the user is locked out.
  - The user remains on the login page.
- **Edge cases considered:**
  - The locked-out account should not reach the inventory page.
  - The error message should be visible and readable.

### Scenario 1.3 — Empty username submission shows validation feedback
- **Priority:** P1
- **Tags:** @regression
- **Preconditions:** The user is on the SauceDemo login page.
- **Steps:**
  1. Leave the Username field empty.
  2. Enter secret_sauce in the Password field.
  3. Click the Login button — expected: the app shows a validation error for a missing username.
- **Assertions:**
  - A visible error message is shown for the missing username.
  - The user stays on the login page.
- **Edge cases considered:**
  - The password remains filled while the username is blank.
  - The form should not navigate away.

### Scenario 1.4 — Empty password submission shows validation feedback
- **Priority:** P1
- **Tags:** @regression
- **Preconditions:** The user is on the SauceDemo login page.
- **Steps:**
  1. Enter standard_user in the Username field.
  2. Leave the Password field empty.
  3. Click the Login button — expected: the app shows a validation error for a missing password.
- **Assertions:**
  - A visible error message is shown for the missing password.
  - The user stays on the login page.
- **Edge cases considered:**
  - The username remains filled while the password is blank.
  - The form should not navigate away.

### Scenario 1.5 — Invalid credentials show a generic login error
- **Priority:** P1
- **Tags:** @regression
- **Preconditions:** The user is on the SauceDemo login page.
- **Steps:**
  1. Enter invalid_user in the Username field — expected: the username is accepted in the form.
  2. Enter secret_sauce in the Password field — expected: the password is accepted in the form.
  3. Click the Login button — expected: the app displays an error indicating the credentials are invalid.
- **Assertions:**
  - A visible error message is shown for invalid credentials.
  - The user remains on the login page.
- **Edge cases considered:**
  - The app should not grant access to the inventory page.
  - The error should be shown consistently for unknown users.

## Not covered (and why)
- Multi-step logout validation is not included because the request is limited to login-flow scenarios.
- UI layout or responsive checks are not included because the focus is on login behaviors and validation.
