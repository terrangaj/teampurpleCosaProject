



export async function modifyGamertag(oldGamertag, newGamertag)
{
    await fetch(`api/users?gamerTag:contains=${oldGamertag}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(newGamertag)
    });

    if (!result.ok) {
        return false;
    }
    return true;
}

