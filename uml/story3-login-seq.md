# Simplified Sequence Diagram  : User logs in

```mermaid
%%{init:{"securityLevel":"loose","layout":"elk","elk":{"nodePlacementStrategy":"NETWORK_SIMPLEX"},"theme":"base",
"themeVariables":{"primaryColor":"#EEE","primaryTextColor":"#009ABE","primaryBorderColor":"#732181","lineColor":"#009ABE","noteBorderColor":"#732181","noteBkgColor":"#F38A00","activationBkgColor":"#F38A00"    }
}}%%
%%----------------------- MERMAID MARKUP BELOW --------------------%%
sequenceDiagram
title: User logs into the website

    actor u as Gamer
    participant p as LoginPage<br><<component>>
    participant s as UserService<br><<service>>

    u->>p: navigates to page
    activate p

    p->>p: renderLoginPage(element, title)
    activate s
    s->>l: 
    alt User object is empty
        s->>p: false
        p-->>u: Error: email or password is incorrect 
    else User object exists
        p->>u: Gamer is logged in
        deactivate p
    