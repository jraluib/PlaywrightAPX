Feature: DemoQA Automation Practice Form
  As a tester
  I want to submit the student registration form
  So that I can verify valid and invalid submissions behave correctly

  Background:
    Given I am on the Practice Form page

  @smoke
  Scenario: Page loads with all key fields visible
    Then the form should display the key fields

  @smoke
  Scenario: Submit the form with all fields filled
    When I fill the form with the following details:
      | First Name    | John                                 |
      | Last Name     | Doe                                  |
      | Email         | john.doe@example.com                 |
      | Gender        | Male                                 |
      | Mobile        | 9876543210                           |
      | Date of Birth | 15 May 1995                          |
      | Subjects      | Maths, Physics                       |
      | Hobbies       | Sports, Music                        |
      | Picture       | sample.png                           |
      | Address       | 123 Test Street, Manila, Philippines |
      | State         | NCR                                  |
      | City          | Delhi                                |
    And I submit the form
    Then the confirmation modal should be displayed with title "Thanks for submitting the form"
    And the confirmation modal should show:
      | Student Name   | John Doe                             |
      | Student Email  | john.doe@example.com                 |
      | Gender         | Male                                 |
      | Mobile         | 9876543210                           |
      | Date of Birth  | 15 May,1995                          |
      | Subjects       | Maths, Physics                       |
      | Hobbies        | Sports, Music                        |
      | Picture        | sample.png                           |
      | Address        | 123 Test Street, Manila, Philippines |
      | State and City | NCR Delhi                            |

  @smoke
  Scenario: Submit the form with only mandatory fields
    When I fill the form with the following details:
      | First Name | Jane       |
      | Last Name  | Smith      |
      | Gender     | Female     |
      | Mobile     | 1234567890 |
    And I submit the form
    Then the confirmation modal should be displayed with title "Thanks for submitting the form"
    And the confirmation modal should show:
      | Student Name | Jane Smith |
      | Gender       | Female     |
      | Mobile       | 1234567890 |

#  Scenario: Closing the confirmation modal returns to the form
#    When I fill the form with the following details:
#      | First Name | Jane       |
#      | Last Name  | Smith      |
#      | Gender     | Female     |
#      | Mobile     | 1234567890 |
#    And I submit the form
#    And I close the confirmation modal
#    Then the confirmation modal should not be displayed

  Scenario Outline: Submit the form with each gender option
    When I fill the form with the following details:
      | First Name | Alex         |
      | Last Name  | Taylor       |
      | Gender     | <gender>     |
      | Mobile     | 1234567890   |
    And I submit the form
    Then the confirmation modal should show:
      | Gender | <gender> |

    Examples:
      | gender |
      | Male   |
      | Female |
      | Other  |

  @negative
  Scenario: Empty submission is rejected
    When I submit the form
    Then the confirmation modal should not be displayed
    And the "First Name" field should be marked invalid
    And the "Last Name" field should be marked invalid
    And the "Mobile" field should be marked invalid

  @negative
  Scenario Outline: Invalid input is rejected
    When I fill the form with the following details:
      | First Name | Jane     |
      | Last Name  | Smith    |
      | Gender     | Female   |
      | Email      | <email>  |
      | Mobile     | <mobile> |
    And I submit the form
    Then the confirmation modal should not be displayed
    And the "<field>" field should be marked invalid

    Examples: Invalid values
      | email         | mobile     | field  |
      | not-an-email  | 1234567890 | Email  |
      | jane@test.com | 12345      | Mobile |
