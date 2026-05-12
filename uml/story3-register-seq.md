# Simplified Sequence Diagram  : User registers

```mermaid
%%{init:{"securityLevel":"loose","layout":"elk","elk":{"nodePlacementStrategy":"NETWORK_SIMPLEX"},"theme":"base",
"themeVariables":{"primaryColor":"#EEE","primaryTextColor":"#009ABE","primaryBorderColor":"#732181","lineColor":"#009ABE","noteBorderColor":"#732181","noteBkgColor":"#F38A00","activationBkgColor":"#F38A00"    }
}}%%
%%----------------------- MERMAID MARKUP BELOW --------------------%%
sequenceDiagram
title: User registers an account

    actor u as Gamer
    participant p as RegisterPage<br><<component>>
    participant s as UserService<br><<service>>
    participant l as UserList<br><<component>>

    u->>p: navigates to page
    activate p

    p->>p: renderRegisterPage(element, title)
    p->>s: register(User[])
    activate s
    s->>s: checkEmail(email)
    s->>p: boolean
    deactivate s
    alt email is taken
        p->>u: Error: email is taken
    else email is not taken
        alt User object is empty
            s->>l: addUser(User[])
            activate l
            deactivate l
            p-->>u: Error: email or password is incorrect
        else User object exists
            p-->>u: Gamer is logged in
        end
    end
    deactivate p

```
