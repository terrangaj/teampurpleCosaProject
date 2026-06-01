# Story 4 Sequence Diagram: User Views the footer and edits profile

```mermaid
%%{init:{"securityLevel":"loose","layout":"elk","elk":{"nodePlacementStrategy":"NETWORK_SIMPLEX"},"theme":"base",
"themeVariables":{"primaryColor":"#EEE","primaryTextColor":"#009ABE","primaryBorderColor":"#732181","lineColor":"#009ABE","noteBorderColor":"#732181","noteBkgColor":"#F38A00","activationBkgColor":"#F38A00"    }
}}%%
%%----------------------- MERMAID MARKUP BELOW --------------------%%

sequenceDiagram
title: User Views footer and edits profile page

   actor u as Gamer
   participant app as App<br><view>
   participant f as footer<br><<component>>
   participant fs as<br><<service>>
   participant db as DbForApi<br><<database>



   u->>app: navigates to a page
   activate app
   app->>f: renderFooter(element,param[])
   activate f

   f->>fs: getFooterMessages()
   activate fs

   fs->>db: fetch(searchQuery)
   alt no data found
        db-->>fs: messages[]: empty
   else
        db-->>fs



  




```
