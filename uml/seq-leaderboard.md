# Simplified Sequence Diagram  : Shopper views a list of products

```mermaid
%%{init:{"securityLevel":"loose","layout":"elk","elk":{"nodePlacementStrategy":"NETWORK_SIMPLEX"},"theme":"base",
"themeVariables":{"primaryColor":"#EEE","primaryTextColor":"#009ABE","primaryBorderColor":"#732181","lineColor":"#009ABE","noteBorderColor":"#732181","noteBkgColor":"#F38A00","activationBkgColor":"#F38A00"    }
}}%%
%%----------------------- MERMAID MARKUP BELOW --------------------%%


sequenceDiagram
title: Simplified Shopper views a list of products

   actor g as Gamer
   participant lp as LeaderboardPage<br><<view>>
   participant l as Leaderboard<br><<component>>
   participant db as DbForApi<br><<database>>
   
   
   g->>lp: navigates to page
   activate lp

   lp->>lp: renderLeaderboardPage(element, title,pageNum)
   lp->>l: renderLeaderboard()
   activate l
   l->>db: getYahtzeeCountScores(int)
   activate db
   db-->>l: returns scores:YahtzeeCountGlobalScores[]

   l->>db: getCrapsScores(display)
   db-->>l: scores:CrapsGlobalScores[]
   deactivate db
   l-->>lp: Rendered Scores Components
   deactivate l
   lp-->>g: Displays Global Scores
   deactivate lp


   







%%----------------------- MERMAID MARKUP ABOVE --------------------%%
```