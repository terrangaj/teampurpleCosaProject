# Simplified Sequence Diagram  : Shopper views a list of products

```mermaid
%%{init:{"securityLevel":"loose","layout":"elk","elk":{"nodePlacementStrategy":"NETWORK_SIMPLEX"},"theme":"base",
"themeVariables":{"primaryColor":"#EEE","primaryTextColor":"#009ABE","primaryBorderColor":"#732181","lineColor":"#009ABE","noteBorderColor":"#732181","noteBkgColor":"#F38A00","activationBkgColor":"#F38A00"    }
}}%%
%%----------------------- MERMAID MARKUP BELOW --------------------%%
sequenceDiagram
title: Simplified Shopper views a list of products

   actor g as Gamer
   participant app as App<br><view>
   participant lp as LeaderboardPage<br><<component>>
   participant ls as LeaderboardList<br><<component>>
   participant ss as ScoresService<br><service>
   participant db as DbForApi<br><<database>>
   
   g->>app: navigates to page
   app-->>lp: renderLeaderboardPage(element,param[]);
   activate lp

   lp->>ss: getGlobalThree(game,param[])
   activate ss
   ss ->> db: fetch(game, searchQuery, sortQuery, pagingQuery)
   db -->> ss: scores[]
   ss-->>lp: scores[]
   lp->>ss: getGlobalThree(game,param[])
   activate ss
   ss ->> db: fetch(game, searchQuery, sortQuery, pagingQuery)
   db -->> ss: scores[]
   ss-->>lp: scores[]
   deactivate ss

   
   lp->>ls: renderLeaderboardList(element,scores[])
   activate ls
   alt no data found
      ls->>lp: HTMLElement: error message
   else
      ls->>lp: HTMLElement: score data

   end
   
   lp->>ls: renderLeaderboardList(element,scores[])
    alt no data found
      ls->>lp: HTMLElement: error message
   else
      ls->>lp: HTMLElement: score data

   end
   
   deactivate ls
   
   lp-->>app: HTMLElement
   deactivate lp
   app-->>g: displays leaderboard page


   







%%----------------------- MERMAID MARKUP ABOVE --------------------%%
```