# Simplified Sequence Diagram : Shopper views a list of products

```mermaid
%%{init:{"securityLevel":"loose","layout":"elk","elk":{"nodePlacementStrategy":"NETWORK_SIMPLEX"},"theme":"base",
"themeVariables":{"primaryColor":"#EEE","primaryTextColor":"#009ABE","primaryBorderColor":"#732181","lineColor":"#009ABE","noteBorderColor":"#732181","noteBkgColor":"#F38A00","activationBkgColor":"#F38A00"    }
}}%%
%%----------------------- MERMAID MARKUP BELOW --------------------%%


sequenceDiagram
title: User plays craps

    actor u as Player
    participant p as CrapsPage<br><<component>>
    participant d as DiceRoller<br><<component>>
    participant l as LeaderboardList<<component>>
    participant f as FactDisplay<<component>>
    participant q as SkillTestingQuestion<<component>>

    u->>p: navigates to page
    activate p

    p->>p: renderCrapsPage(element, params)
    p->>l: renderLeaderboardList(element, params)
    p->>d: renderDiceRoller(element, params, diceArray)
    activate d
    d-->>p: Rendered Dice Component
    deactivate d

    p-->>u: Displays craps page with roll button and leaderboard
    loop for each roll
        u->>p: Clicks roll button
        p->>f: Generate a new fact
        activate f
        f-->>p: Display the new fact
        deactivate f 
        activate d
        p->>d: rollDie()

        loop for each die
            d->>d: Math.random() -> faceValue
            d->>d: update diceArray[i]
        end

        d-->>p: diceArray updated
        deactivate d

        p->>p: scoreCheck()

        p-->>u: Displays roll result

        alt User loses the game
            p->>q: generateQuestion()
            activate q
            q-->>p: renderQuestion(element, params)
            deactivate q
            p-->>u: Display a question
            u->>p: Select an answer
            p->>q: checkAnswer(value)
            alt Answer is true
                p->>p: uploadCrapsScore(winStreak)
                p-->>u: Display success message
            else Answer is False
                p-->>u: Display failure message
            end
        else User wins the game
            p->>p: evaluateStreak()
        end
    end

    deactivate p

```
