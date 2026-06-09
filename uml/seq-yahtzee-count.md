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
    participant api as JSON API<br><<component>>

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

    alt User saves or unsaves a dice
        u->>ycp: User clicks on dice
        ycp->>dr: toggles locked class on dice
    end


    u->>ycp: User clicks on category
    ycp->>ysc: category anonymous click function called
    ysc->>ysc: verifyScore();

    alt User dice are not allowed to score
        ysc-->>ysc: returns false:boolean 
        
    else User dice are allowed to score
        ysc-->>ysc: returns true: boolean 
        ysc->>ysc: addScore(scoreSelection)
        ysc-->>ysc: returns input: int
        ysc->>ysc: updateScore()
        ysc-->>ysc: returns score: int
        ysc-->>ycp: renders score updates
        ycp-->>u: Displays updated score and score chart
    end

    alt Not all categories filled
        ysc->>ysc: gameOver()
        ysc-->>ysc: returns false: boolean

    else All categories filled
        ysc->>ysc: gameOver()
        ysc-->>ysc: returns true: boolean

        deactivate dr

        ysc->>ycp: submitScore(score)
        deactivate ysc

        ycp->>sservice: uploadYahtzeeCountScore()
        activate sservice

        alt User is logged in
            sservice->>api: score posted
            activate api
            deactivate api
            sservice-->>ycp: returns boolean: true
            ycp-->>u: renders Score Submitted message
        else User is playing as a guest
            sservice-->>ycp: returns boolean: false
            ycp-->>u: renders Must Log In message
        end
    end

    deactivate sservice
    deactivate ycp
    

```
