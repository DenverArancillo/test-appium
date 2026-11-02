Feature: Welcome page

    @test
    Scenario: I first load the app
        Given I am in the Welcome page 1
        When I click on the Next button on Welcome page 1
        Then I should see the welcome page 2
        When I click on the Next button on Welcome page 2