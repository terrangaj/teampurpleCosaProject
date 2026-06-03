# Sequence Diagram for Story 1 : User plays basic yahtzee count

```mermaid
%%{init:{"securityLevel":"loose","layout":"elk","elk":{"nodePlacementStrategy":"NETWORK_SIMPLEX"},"theme":"base",
"themeVariables":{"primaryColor":"#EEE","primaryTextColor":"#009ABE","primaryBorderColor":"#732181","lineColor":"#009ABE","noteBorderColor":"#732181","noteBkgColor":"#F38A00","activationBkgColor":"#F38A00"    }
}}%%
%%----------------------- MERMAID MARKUP BELOW --------------------%%

sequenceDiagram
    title Story 1 : User plays basic yahtzee count
    autonumber

    actor u as User
    participant ycp as YahtzeeCountPage<br><<component>>
    participant ysc as YahtzeeScoreChart<br><<component>>
    participant dr as DiceRoller<br><<component>>
    participant sservice as ScoreService<br><<service>>

    u->>ycp: navigates to page
    activate ycp

    ycp->>ycp: renderYahtzeeCountBasicPage(element, title)

    ycp->>ysc: renderYahtzeeScoreChart(element, score, addScore)
    activate ysc

    loop for each score category in score chart
        ysc->>ysc: createCategory(category)
        ysc-->>ysc: returns newCategory: HTMLElement
    end
    
    ysc-->>ycp: renders Yahtzee Score Chart Component


    ycp->>dr: createDiceRender(element, numdice, diceArray)
    activate dr
    dr-->>ycp: returns diceRoller: HTMLElement
    ycp-->>ycp: renders Dice Roller Component

    ycp-->>u: Displays Yahtzee Count Page


    u->>ycp: User rolls dice
    ycp->>dr: rollDie()
    dr->>ycp: doneRoll()
    ycp-->>u: Displays new dice roll

    alt User saves a dice
        u->>ycp: User clicks on dice
        %%what else...
    end


    u->>ycp: User clicks on category
    ysc->>ysc: verifyScore();

    alt User dice are not allowed to score
        ysc->>ysc: returns false:boolean 
        
    else User dice are allowed to score
        ysc->>ysc: returns true:boolean 
        ycp->>ysc: addScore(scoreSelection)
        ysc-->>ysc: returns input: int
        ysc->>ysc: updateScore()
        ysc-->>ysc: returns score: int
    end


    ysc-->>u: Display updated score

    

    %% Submit score function from the pass by reference. YahtzeeCountPage
    %% is the only one that talks to ScoreService
    alt All categories filled
        deactivate dr

        ysc->>ysc: buildScoreObject(score)
        ysc-->>ysc: returns scoreObject: Object

        ysc->>ycp: submitScore(scoreObject)
        ycp->>sservice: uploadYahtzeeCountScore()
        activate sservice
        sservice-->>ycp: returns confirmationMessage: String
        deactivate sservice
        ycp-->>u: renders Confirmation Message
    end

    deactivate ycp
    deactivate ysc

```
