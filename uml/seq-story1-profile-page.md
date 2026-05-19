# Story 1 Sequence Diagram: User Views Profile Page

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
    Participant c as PersonalLeaderboard<br><<component>>

    a->>p: navigates to page
    activate p

    p->>p: renderProfilePage(element, title)

    p ->> u: getUser()
    activate u

    u-->>p: Returns User Object

    loop for each game
        p ->> u: getPersonal(game)
    
        u -->> p: Returns up to the top 5 games: []
        deactivate u

        Note over p, c: The params is the array returned from the<br>getPersonalThree function
        p ->> c: renderPersonalLb(element, params)
        activate c

        c -->> p: Rendered leaderboard component
        deactivate c
    end


    p-->>a: Displays full profile page
    deactivate p





```
