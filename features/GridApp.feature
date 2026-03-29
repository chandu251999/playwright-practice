Feature: Grid Application

    @Invalid
    Scenario: Inavlid orgId validation
        Given Login to Grid Application using orgId "home", emailId "chandana@workongrid.com" and password "Chandana@12345"
        Then Verify error message "Organization Id is invalid" is displayed.

    @Valid
    Scenario Outline: Valid user login validation
        Given Login to Grid Application using orgId "<orgId>", emailId "<emailId>" and password "<password>"
        Examples:
            | orgId    | emailId                 | password       |
            | homepage | chandana@workongrid.com | Chandana@12345 |
            | homepage | testing@workongrid.com  | Testing@12345  |


