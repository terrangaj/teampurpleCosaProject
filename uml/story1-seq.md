# Simple Sequence Diagram: User Views Profile Page

```mermaid
%%{init:{"securityLevel":"loose","layout":"elk","elk":{"nodePlacementStrategy":"NETWORK_SIMPLEX"},"theme":"base",
"themeVariables":{"primaryColor":"#EEE","primaryTextColor":"#009ABE","primaryBorderColor":"#732181","lineColor":"#009ABE","noteBorderColor":"#732181","noteBkgColor":"#F38A00","activationBkgColor":"#F38A00"    }
}}%%
%%----------------------- MERMAID MARKUP BELOW --------------------%%

sequenceDiagram
title: User Views Profile Page

    actor a as User
    Participant p as profilePage<br><<view>>
    Participant u as UserService<br><<service>>
    Participant c as UserCard<br><<component>>

    a->>p: navigates to page
    activate p

    p->>p: renderProfilePage(element, title)

    p ->> u: getUser(id)
    activate u
    u-->>p: Return User Information
    deactivate u
    p->> c: renderUserCard(element, user)
    activate c
    c -->> p: Rendered user card
    deactivate c


    p-->>a: Displays full profile page
    deactivate p





```
