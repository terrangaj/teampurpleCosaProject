# Simplified Sequence Diagram : User Plays Pig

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

    u->>p: navigates to page
    activate p

    p->>p: renderPigPage(element, params)
    p->>d: createDiceRender(element, params, diceArray)
    activate d
    d-->>p: Rendered Dice Component
    deactivate d

    p-->>u: Displays Pig Page with roll button

    u->>p: Clicks roll button
    p->>d:rollDie()
    activate d

    loop for each die
        d->>d: Math.random() -> faceValue
        d->>d: update diceArray[i]
    end

    d-->>p: diceArray updated
    deactivate d

    p->>p: scoreCheck()
    activate p
    p-->>p: result: "Win" | "Loss" | "Point set to N"
    deactivate p

    p-->>u: Displays roll result
    deactivate p

```
