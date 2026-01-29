
Test cases prompt
"I am a Test Engineer. Customers of our e-commerce site complain that 'The total discount is calculated incorrectly when a coupon code is used.' Please generate 20 different edge case scenarios for this bug, covering various discount types (percentage, fixed amount), currency issues, multiple coupons, and boundary conditions."



Gherkin prompt
"I have a complex e-commerce discount scenario: 'A percentage coupon is applied after an existing item-level discount, then combined with a global fixed-amount coupon, and finally subjected to specific rounding rules.'

Please write this as a detailed Gherkin (Given/When/Then) test scenario. Include a 'Background' section and a 'Examples' table with numeric values to make it concrete. Use professional BDD syntax."


Feature: Complex discount calculation with multiple coupons and rounding rules

  Background:
    Given the e-commerce platform calculates discounts in the following order:
      | Order |
      | Item-level discounts |
      | Percentage-based coupons |
      | Fixed-amount cart coupons |
    And all monetary calculations are rounded to 2 decimal places using standard rounding (HALF_UP)
    And tax and shipping are excluded from discount calculations

  Scenario Outline: Percentage coupon applied after item-level discount and combined with a fixed cart coupon
    Given a customer has a shopping cart with a single item priced at <ItemPrice>
    And the item has an existing item-level discount of <ItemDiscountPercent> percent
    And a percentage coupon of <CouponPercent> percent is applied to the discounted item price
    And a fixed-amount cart coupon of <FixedCouponAmount> is applied after the percentage coupon
    When the system calculates the final payable amount
    Then the item-level discounted price should be <PriceAfterItemDiscount>
    And the price after applying the percentage coupon should be <PriceAfterPercentageCoupon>
    And the final cart total after applying the fixed coupon should be <FinalTotal>
    And the final total should never be less than zero

  Examples:
    | ItemPrice | ItemDiscountPercent | CouponPercent | FixedCouponAmount | PriceAfterItemDiscount | PriceAfterPercentageCoupon | FinalTotal |
    | 100.00    | 10                  | 20            | 5.00               | 90.00                  | 72.00                      | 67.00      |
    | 59.99     | 15                  | 10            | 10.00              | 50.99                  | 45.89                      | 35.89      |
    | 25.50     | 5                   | 50            | 20.00              | 24.23                  | 12.12                      | 0.00       |



FINAL 

Feature: Correct calculation of combined discounts with rounding rules

  As a customer
  I want discounts to be calculated correctly
  So that the final payable amount is accurate and never negative

  Background:
    Given the discount calculation order is:
      | Priority | Discount Type              |
      | 1        | Item-level discounts       |
      | 2        | Percentage-based coupons   |
      | 3        | Fixed-amount cart coupons  |
    And all monetary values are rounded to 2 decimal places using HALF_UP rounding
    And taxes and shipping fees are excluded from all discount calculations

  Scenario Outline: Calculate final total when item-level, percentage, and fixed coupons are applied
    Given a shopping cart contains a single item priced at <ItemPrice>
    And the item has an item-level discount of <ItemDiscountPercent> percent
    When a percentage coupon of <CouponPercent> percent is applied
    And a fixed cart coupon of <FixedCouponAmount> is applied
    Then the item price after the item-level discount should be <PriceAfterItemDiscount>
    And the item price after the percentage coupon should be <PriceAfterPercentageCoupon>
    And the final cart total should be <FinalTotal>
    And the final cart total should be greater than or equal to 0.00

  Examples:
    | ItemPrice | ItemDiscountPercent | CouponPercent | FixedCouponAmount | PriceAfterItemDiscount | PriceAfterPercentageCoupon | FinalTotal |
    | 100.00    | 10                  | 20            | 5.00              | 90.00                  | 72.00                      | 67.00      |
    | 59.99     | 15                  | 10            | 10.00             | 50.99                  | 45.89                      | 35.89      |
    | 25.50     | 5                   | 50            | 20.00             | 24.23                  | 12.12                      | 0.00       |
