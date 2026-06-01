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
   participant fs as FooterService <br><<service>>
   participant db as DbForApi<br><<database>



   u->>app: navigates to a page
   
   app->>f: renderFooter(element,param[])
   activate f

   f->>fs: getFooterMessages()
   activate fs

   fs->>db: fetch(searchQuery)
   alt no data found
        db-->>fs: messages[]: empty
   else
        db-->>fs: messages[]: db stored messages

   end

   fs-->>f:messages[]
   deactivate fs

   f-->>app:HTMLElement
   deactivate f

   app-->>u: displays dynamic footer 

