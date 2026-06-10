# Simplified Sequence Diagram : User Plays Big Pig

```mermaid
%%{init:{"securityLevel":"loose","layout":"elk","elk":{"nodePlacementStrategy":"NETWORK_SIMPLEX"},"theme":"base",
"themeVariables":{"primaryColor":"#EEE","primaryTextColor":"#009ABE","primaryBorderColor":"#732181","lineColor":"#009ABE","noteBorderColor":"#732181","noteBkgColor":"#F38A00","activationBkgColor":"#F38A00"    }
}}%%
%%----------------------- MERMAID MARKUP BELOW --------------------%%
sequenceDiagram
title: User Plays Pig 

    actor u as Player
    participant p as PigPage<br><<view>>
    participant d as DiceRoller<br><<component>>
    participant s as ScoresService<br><<service>>
    participant h as HelpButton<br><<component>>
    participant l as LeaderboardList<br><<component>>

    u->>p: navigates to page
    activate p

    p->>p: renderPigPage(element, params)
    p->>p: updateLeaderboard()

    p->>l: renderLeaderboardList(element, params)
    activate l
    l-->p: Rendered Leaderboard Componenet
    deactivate l

    p->>h: renderHelpButton()
    activate h
    h-->p: Rendered Help Button Componenet
    deactivate h

    p->>d: createDiceRender(element, params, diceArray)
    activate d
    d-->>p: Rendered Dice Component
    deactivate d

    p-->>u: Displays Pig Page with roll button, leaderboard, help button

    u->>p: Clicks roll button
    p->>d:rollDie()
    activate d
    d-->>p: diceArray updated
    deactivate d

    p->>p: scoreCheck()
    alt first die Rolled a 1
        alt second die rolled not 1
        p->>p: currScore = 0
        p->>p: totalTurns = 0
        p->>p: btn.disabled = true
        else second die rolled 1 
        p->>p:currScore += 25
        p->>p:totalTurns++
        p->>p:btn.disabled = false
        end
    else first die Rolled Not 1
        alt second die rolled 1
        p->>p: currScore = 0
        p->>p: totalTurns = 0
        p->>p: btn.disabled = true
        else
        p->>p:currScore += currentRoll
        p->>p:totalTurns++
        p->>p:btn.disabled = false
        end
    end

    u->>p: Clicks hold button
    alt User holds
        alt Score Less Than 100
            p->>p: holdScore(currScore)
        end

        alt Score Greater Than 100
            p->>p: holdScore(currScore)
            p->>p: calcScore(heldScore, totalTurns, totalHolds)
            p->>p: modalWin()
            p->>s: uploadPigScore(score)

            alt User Logged In
                s-->p: return true
            else User Not Logged In
                s-->p: return false
            end
        end
    end

    p-->>u: Displays roll result
    deactivate p
```
