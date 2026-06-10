# Story 4 Sequence Diagram: User Views the footer 

```mermaid
%%{init:{"securityLevel":"loose","layout":"elk","elk":{"nodePlacementStrategy":"NETWORK_SIMPLEX"},"theme":"base",
"themeVariables":{"primaryColor":"#EEE","primaryTextColor":"#009ABE","primaryBorderColor":"#732181","lineColor":"#009ABE","noteBorderColor":"#732181","noteBkgColor":"#F38A00","activationBkgColor":"#F38A00"    }
}}%%
%%----------------------- MERMAID MARKUP BELOW --------------------%%

sequenceDiagram
title: User Views footer 

   actor u as User
   participant app as App<br><view>
   participant f as Footer<br><<component>>
   participant ms as MessagesService <br><<service>>
   participant db as DbForApi<br><<database>



   u->>app: navigates to a page
   
   app->>ms: getFooterMessages()
   activate ms

   ms->>db: getFooterMessages()
   db-->>ms: messages[]
   ms-->>app: messages[]
   deactivate ms

   app->>f: renderFooter(element,params:{messages[]})
   activate f
   f-->>app: HTMLElement footer
   deactivate f

   app-->>u: rendered footer

