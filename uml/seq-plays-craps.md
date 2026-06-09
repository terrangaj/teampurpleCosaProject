# Simplified Sequence Diagram : Shopper views a list of products

```mermaid
%%{init:{"securityLevel":"loose","layout":"elk","elk":{"nodePlacementStrategy":"NETWORK_SIMPLEX"},"theme":"base",
"themeVariables":{"primaryColor":"#EEE","primaryTextColor":"#009ABE","primaryBorderColor":"#732181","lineColor":"#009ABE","noteBorderColor":"#732181","noteBkgColor":"#F38A00","activationBkgColor":"#F38A00"    }
}}%%
%%----------------------- MERMAID MARKUP BELOW --------------------%%


sequenceDiagram
title: User plays basic craps

    actor u as Player
    participant p as CrapsPage<br><<component>>
    participant d as DiceRoller<br><<component>>

    u->>p: navigates to page
    activate p

    p->>p: renderCrapsPage(element, params)
    p->>d: createDiceRender(element, params, diceArray)
    activate d
    d-->>p: Rendered Dice Component
    deactivate d

    p-->>u: Displays craps page with roll button

    u->>d: Clicks roll button
    activate d
    d->>d: rollDie()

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
