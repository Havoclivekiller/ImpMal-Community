import { registerConstants } from "./constants.js";
import { registerZoneTooltip } from "./zoneTooltip/zoneTooltip.js";

import { registerActiveSuperiority } from "./activeSuperiority/activeSuperiority.js";
import { registerAlternativeInitiative } from "./alternativeInitiative/alternativeInitiative.js";
import { registerAlternativeMasterCrafted } from "./alternativeMasterCrafted/alternativeMasterCrafted.js";
import { registerAlternativeRend } from "./alternativeRend/alternativeRend.js";
import { registerAutoCritKillHandling } from "./autoCritHandling/autoCritHandling.js";
import { registerChangeConditionImages } from "./changeConditionImages/changeConditionImages.js";
import { registerCounterAttack } from "./counterAttack/counterAttack.js";
import { registerDenyTheWitch } from "./denyTheWitch/denyTheWitch.js";
import { registerDeleteIniMessage } from "./deleteIni/deleteIni.js";
import { registerDoublesEveryTest } from "./doublesEveryTest/doublesEveryTest.js";
import { registerNotedRange } from "./notedRange/notedRange.js";
import { registerPartySheet } from "./party-sheet/party-sheet.js";
import { registerPromptRoll } from "./promptRoll/promptRoll.js";
import { registerShootingMelee } from "./shootingMelee/shootingMelee.js";
import { registerTokenRuler } from "./tokenRuler/tokenRuler.js";
import { registerForceNerf } from "./forceNerf/forceNerf.js";
import { registerAutomateInflict } from "./automateInflict/automateInflict.js";
import { registerAutomateSpread } from "./automateSpread/automateSpread.js";
import { registerAdditionalRange } from "./additionalRange/additionalRange.js";

Hooks.on('init', () => {
    registerConstants();

    if (game.settings.get("impmal-community", "tokenRuler") === true) {
        registerTokenRuler();
    }

    if (game.settings.get("impmal-community", "alternativeInitiative") === true) {
        registerAlternativeInitiative();
    }

    if (game.settings.get("impmal-community", "alternativeMasterCrafted") === true) {
        registerAlternativeMasterCrafted();
    }

    if (game.settings.get("impmal-community", "alternativeRend") === true) {
        registerAlternativeRend();
    }

    if (game.settings.get("impmal-community", "changeConditionImages") === true) {
        registerChangeConditionImages();
    }

    if (game.settings.get("impmal-community", "activeSuperiority") === true) {
        registerActiveSuperiority();
    }

    if (game.settings.get("impmal-community", "shootingIntoMelee") === true) {
        registerShootingMelee();
    }

    if (game.settings.get("impmal-community", "computeDoublesAll") === true) {
        registerDoublesEveryTest();
    }

    if (game.settings.get("impmal-community", "autoCritKillNpcs") === true ||
        game.settings.get("impmal-community", "showNpcCrit") === true) {
        registerAutoCritKillHandling();
    }

    if (game.settings.get("impmal-community", "deleteIniMessage") === true) {
        registerDeleteIniMessage();
    }

    if (game.settings.get("impmal-community", "notedRange") === true) {
        registerNotedRange();
    }

    if (game.settings.get("impmal-community", "counterAttack") !== "disabled") {
        registerCounterAttack();
    }

    if (game.settings.get("impmal-community", "denyTheWitch") !== "disabled") {
        registerDenyTheWitch();
    }

    if (game.settings.get("impmal-community", "forceNerf") === true) {
        registerForceNerf();
    }

    if (game.settings.get("impmal-community", "zoneTooltip") === true) {
        registerZoneTooltip();
    }

    if (game.settings.get("impmal-community", "automateInflict") !== "disabled") {
        registerAutomateInflict();
    }

    if (game.settings.get("impmal-community", "spreadSettings").enabled) {
        registerAutomateSpread();
    }

    if (game.settings.get("impmal-community", "additionalRange") > 0) {
        registerAdditionalRange();
    }

    registerPartySheet();
    registerPromptRoll();
});
