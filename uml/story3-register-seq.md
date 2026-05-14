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
    participant api as JSON API<br><<component>>

    u->>p: navigates to page
    activate p
    p->>p: renderRegisterPage(element, title)
    u->>p: fills in required fields and submits form
    p->>p: validate(password, confrimPassword)
    alt validation fails
        p-->>u: Error: invalid password or passwords dont match
    else validation passes
    p->>s: register(gamerTag, email, password, avatarId)
        activate s
        s->>api: GET /users?email=email
        activate api 
        api->>s: User[]
        deactivate api
        alt email is taken(User[] is not empty)
            s->>p: email already in use
            p-->>u: Error: email is already taken
        else email is availabel
            s->>spi: POST /users (ga,erTag, email, password, avatarID)
            activate api
            api->>s: new User
            deactivate api
            s->>p: registration successful
            p-->>u: Gamer is registered and logged in
        end
        deactivate s
    end
    deactivate p
```
