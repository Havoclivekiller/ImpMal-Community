const MODULE_ID = "impmal-community";

const DialogV2 = foundry.applications.api.DialogV2;
const psyker = "psyker";
const aegis = "emperorsaegis";
const talents = [psyker, aegis];

const DENIES = "denyTries";

export function registerDenyTheWitch() {
    Hooks.on("renderChatMessageHTML", (message, html) => {
        if (message.system.class === "PowerTest") {
            _injectDenyTheWitchButton(message, html);
        }
    });
}

function _injectDenyTheWitchButton(message, html) {
    const result = message.system?.result;
    if (!result || result.outcome === "failure") return;

    const buttonsDiv = html.querySelector(".test-details");
    if (!buttonsDiv) return;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.classList.add("deny-the-witch-btn");
    btn.innerHTML = `<i class="fa-solid fa-chain-broken"></i> ${game.i18n.localize("IMPMAL_COMMUNITY.DenyTheWitch.Button")}`;
    btn.addEventListener("click", ev => {
        ev.preventDefault();
        _applyDenyTheWitch(message);
    });
    buttonsDiv.appendChild(btn);
}

async function _applyDenyTheWitch(message) {
    let denier;
    let availableActors =
        game.actors
            ?.filter(actor => actor.isOwner && actor.hasPlayerOwner)
            .filter(actor =>
                actor.items.some(item =>
                    talents.includes(item.name.replaceAll(" ", "").replaceAll("’", "").toLowerCase())
                )
            ) ?? [];

    if (availableActors.length == 0) {
        return;
    }

    if (availableActors.length == 1) {
        denier = availableActors[0];
    } else {
        let allActors = "";
        availableActors.forEach(t => {
            allActors = allActors.concat(`
                            <option value="${t.id}">${t.name}</option>`);
        });
        const dialog_content = `
                <select name ="actor">
                ${allActors}
                </select>`;

        let values = await DialogV2.input({
            content: dialog_content
        });

        denier = game.actors?.get(values.actor);
    }

    // Determine test type based on talent
    const isPsyker = denier.items.some(
        item => item.name.replaceAll(" ", "").replaceAll("’", "").toLowerCase() === psyker
    );
    const isAegis = denier.items.some(
        item => item.name.replaceAll(" ", "").replaceAll("’", "").toLowerCase() === aegis
    );

    const currentDenies = message.getFlag(MODULE_ID, DENIES) || 0;

    //test get -SL according to current denies
    let fields = {
        difficulty: "challenging",
        SL: currentDenies * -1
    };

    let test;
    if (isPsyker) {
        test = await denier.setupSkillTest(
            { key: "psychic", name: "Psychic Mastery" },
            {
                appendTitle: ` - ${game.i18n.localize("IMPMAL_COMMUNITY.DenyTheWitch.Title")}`,
                fields: fields
            }
        );
    } else if (isAegis) {
        // Aegis uses Discipline characteristic with Psychic skill specialization
        test = await denier.setupSkillTest(
            { key: "discipline", name: "Psychic" },
            {
                appendTitle: ` - ${game.i18n.localize("IMPMAL_COMMUNITY.EmperorsAegis.Title")}`,
                fields: fields
            }
        );
    }

    if (test) {
        await message.setFlag(MODULE_ID, DENIES, currentDenies + 1);

        // If the denial test has a positive SL, subtract it from the attacker's message SL
        const gainedSL = test.result.SL || 0;
        if (gainedSL > 0) {
            message.system.test.modify({ data: {SL: gainedSL * -1 + message.system.test.data.SL }});
        }
    }
}
