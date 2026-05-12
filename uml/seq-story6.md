# Sequence Diagram for Story 6 : User can score categories in yahtzee count

```mermaid
%%{init:{"securityLevel":"loose","layout":"elk","elk":{"nodePlacementStrategy":"NETWORK_SIMPLEX"},"theme":"base",
"themeVariables":{"primaryColor":"#EEE","primaryTextColor":"#009ABE","primaryBorderColor":"#732181","lineColor":"#009ABE","noteBorderColor":"#732181","noteBkgColor":"#F38A00","activationBkgColor":"#F38A00"    }
}}%%
%%----------------------- MERMAID MARKUP BELOW --------------------%%

sequenceDiagram
    title Story 6: User can score categories in yahtzee count
    autonumber

    actor u as User
    participant ycp as YahtzeeCountPage
    participant ysc as YahtzeeScoreChart

    u->>ycp: navigates to page
    activate ycp

    ycp->>ycp: renderYahtzeeCountPage(element, title)

    ycp->>ysc: renderYahtzeeScoreChart(element)
    activate ysc

    loop for each score category in score chart
        ysc->>ysc: createScoreCategory(String)
        ysc-->>ysc: HTMLElement
    end

    ysc-->>ycp: HTMLElement


    ycp-->>u: Displays Yahtzee Count Page
    deactivate ycp

    u->>ysc: User enters score in textbox
    u->>ysc: User clicks on category

    ysc->>ysc: addScore(scoreSelection)

    ysc-->>u: Display updated score

    deactivate ysc

```
