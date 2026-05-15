# Simplified Sequence Diagram : Shopper views a list of products

```mermaid
%%{init:{"securityLevel":"loose","layout":"elk","elk":{"nodePlacementStrategy":"NETWORK_SIMPLEX"},"theme":"base",
"themeVariables":{"primaryColor":"#EEE","primaryTextColor":"#009ABE","primaryBorderColor":"#732181","lineColor":"#009ABE","noteBorderColor":"#732181","noteBkgColor":"#F38A00","activationBkgColor":"#F38A00"    }
}}%%
%%----------------------- MERMAID MARKUP BELOW --------------------%%


sequenceDiagram
title: Player views game score in craps

    actor u as Player
    participant p as CrapsPage<br><<component>>
    participant ss as ScoreService<br><<service>>
    participant sd as ScoreDisplay<br><<component>>

    u->>p: navigates to page
    activate p

    p->>p: renderCrapsPage(element, params)

    p->>ss: getScore()
    activate ss
    Note right of ss: Reads currentRound, <br>CurrentWinStreak,<br>allTimeWinStreak from JSON db
    ss-->>p: score: Object
    deactivate ss

    p->>sd: renderScoreDisplay(element, score)
    activate sd
    sd-->>p: Rendered Score Display
    deactivate sd

    p-->>u: Displays current score on page

    Note over p, ss: After a round completes (story4)...

    p->>s: saveScore(updatedScore)
    activate ss
    Note right of ss: Writes updated currentRound,<br>currentWinStreak,<br>allTimeWinstreak to JSON db
    ss-->>p: confimed
    deactivate ss

    p->>sd: renderScoreDisplay(element, updatedScore)
    activate sd
    sd-->>p: Updated Score Display
    deactivate sd

    p-->>u: Displays updated score
    deactivate p

```
