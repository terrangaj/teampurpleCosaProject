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
    participant api as JSON API<br><<datastore>>

    u->>p: navigates to page
    activate p

    p->>p: renderLoginPage(element, title)
    u->>p: submits email and password
    p->>s: login(email, password)
    activate s
    s->>api: GET /users?email=email&password=password
    activate api
    api->>s: User[]
    deactivate api
    s->>p: User[]
    deactivate s
    alt User object is empty
        p-->>u: Error: email or password is incorrect
    else User object exists
        p-->>u: Gamer is logged in
    end
    deactivate p

```