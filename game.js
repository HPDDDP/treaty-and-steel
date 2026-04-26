(() => {
  "use strict";

  const WIN_SUPPLIES = 16;
  const MAX_YEAR = 1910;
  const SVG_NS = "http://www.w3.org/2000/svg";

  const POWERS = {
    ALB: { name: "Albion", zh: "阿尔比恩", color: "#2f5fb7", text: "#ffffff" },
    FRN: { name: "Franconia", zh: "法兰科尼亚", color: "#55acd8", text: "#10212a" },
    GER: { name: "Germania", zh: "日耳曼尼亚", color: "#2f353a", text: "#ffffff" },
    AUS: { name: "Austra", zh: "奥斯特拉", color: "#c94738", text: "#ffffff" },
    ITA: { name: "Italica", zh: "伊塔利卡", color: "#2aa25b", text: "#ffffff" },
    RUS: { name: "Rusvia", zh: "罗斯维亚", color: "#e6e1d3", text: "#1d252d" },
    TUR: { name: "Turan", zh: "图兰", color: "#f0c541", text: "#1d1a12" },
  };

  const TERRITORIES = {
    NAT: { name: "North Atlantic", short: "NAt", terrain: "sea", x: 94, y: 245, w: 190, h: 220 },
    NTH: { name: "Northern Sea", short: "NTh", terrain: "sea", x: 347, y: 214, w: 170, h: 165 },
    MID: { name: "Mid Ocean", short: "Mid", terrain: "sea", x: 146, y: 558, w: 210, h: 170 },
    WES: { name: "Western Sea", short: "Wes", terrain: "sea", x: 354, y: 675, w: 210, h: 120 },
    TYN: { name: "Tyrrhenian Sea", short: "Tyn", terrain: "sea", x: 510, y: 710, w: 165, h: 112 },
    ADR: { name: "Adriatic Sea", short: "Adr", terrain: "sea", x: 666, y: 681, w: 148, h: 118 },
    ION: { name: "Ionian Sea", short: "Ion", terrain: "sea", x: 690, y: 770, w: 185, h: 100 },
    AEG: { name: "Aegean Sea", short: "Aeg", terrain: "sea", x: 867, y: 733, w: 150, h: 120 },
    BLA: { name: "Black Sea", short: "Bla", terrain: "sea", x: 945, y: 601, w: 175, h: 130 },
    BAL: { name: "Baltic Sea", short: "Bal", terrain: "sea", x: 641, y: 213, w: 190, h: 132 },

    HIG: { name: "Highport", short: "HIG", terrain: "coast", supply: true, home: "ALB", x: 214, y: 126, w: 84, h: 72 },
    KIN: { name: "Kingsbay", short: "KIN", terrain: "coast", supply: true, home: "ALB", x: 198, y: 245, w: 92, h: 76 },
    SOU: { name: "Southmarch", short: "SOU", terrain: "coast", supply: true, home: "ALB", x: 238, y: 358, w: 92, h: 72 },

    BRS: { name: "Brestal", short: "BRS", terrain: "coast", supply: true, home: "FRN", x: 311, y: 424, w: 92, h: 72 },
    PAR: { name: "Parise", short: "PAR", terrain: "land", supply: true, home: "FRN", x: 407, y: 431, w: 88, h: 74 },
    GAS: { name: "Gascogne", short: "GAS", terrain: "coast", x: 346, y: 551, w: 104, h: 80 },
    MAR: { name: "Marseille", short: "MAR", terrain: "coast", supply: true, home: "FRN", x: 456, y: 599, w: 96, h: 76 },

    BEL: { name: "Belga", short: "BEL", terrain: "coast", supply: true, x: 434, y: 344, w: 76, h: 62 },
    HOL: { name: "Hollin", short: "HOL", terrain: "coast", supply: true, x: 498, y: 304, w: 76, h: 64 },
    DEN: { name: "Danelaw", short: "DEN", terrain: "coast", supply: true, x: 573, y: 235, w: 82, h: 64 },
    NOR: { name: "Norheim", short: "NOR", terrain: "coast", supply: true, x: 512, y: 96, w: 94, h: 76 },
    SWE: { name: "Svea", short: "SWE", terrain: "coast", supply: true, x: 660, y: 120, w: 96, h: 78 },
    TUN: { name: "Tunis", short: "TUN", terrain: "coast", supply: true, x: 495, y: 785, w: 86, h: 62 },
    IBE: { name: "Iber", short: "IBE", terrain: "coast", supply: true, x: 205, y: 625, w: 126, h: 96 },

    RHI: { name: "Rhine", short: "RHI", terrain: "land", x: 505, y: 407, w: 86, h: 70 },
    KIE: { name: "Kielmark", short: "KIE", terrain: "coast", supply: true, home: "GER", x: 548, y: 333, w: 86, h: 70 },
    BER: { name: "Berlin", short: "BER", terrain: "coast", supply: true, home: "GER", x: 643, y: 335, w: 88, h: 72 },
    MUN: { name: "Munwald", short: "MUN", terrain: "land", supply: true, home: "GER", x: 582, y: 482, w: 92, h: 72 },
    SIL: { name: "Silesia", short: "SIL", terrain: "land", x: 679, y: 448, w: 84, h: 68 },
    BOH: { name: "Bohemia", short: "BOH", terrain: "land", x: 623, y: 548, w: 82, h: 66 },

    VIE: { name: "Veyr", short: "VIE", terrain: "land", supply: true, home: "AUS", x: 696, y: 574, w: 86, h: 68 },
    BUD: { name: "Buda", short: "BUD", terrain: "land", supply: true, home: "AUS", x: 791, y: 584, w: 88, h: 70 },
    TRI: { name: "Trieste", short: "TRI", terrain: "coast", supply: true, home: "AUS", x: 633, y: 642, w: 84, h: 66 },
    GAL: { name: "Galicia", short: "GAL", terrain: "land", x: 771, y: 478, w: 94, h: 70 },
    SER: { name: "Serbia", short: "SER", terrain: "land", supply: true, x: 742, y: 663, w: 82, h: 64 },
    RUM: { name: "Ruma", short: "RUM", terrain: "coast", supply: true, x: 843, y: 574, w: 92, h: 70 },
    BUL: { name: "Bulgar", short: "BUL", terrain: "coast", supply: true, x: 846, y: 654, w: 86, h: 68 },
    GRE: { name: "Hellas", short: "GRE", terrain: "coast", supply: true, x: 792, y: 741, w: 84, h: 66 },

    VEN: { name: "Veneta", short: "VEN", terrain: "coast", supply: true, home: "ITA", x: 553, y: 635, w: 82, h: 64 },
    ROM: { name: "Roma", short: "ROM", terrain: "coast", supply: true, home: "ITA", x: 564, y: 716, w: 84, h: 66 },
    NAP: { name: "Napoli", short: "NAP", terrain: "coast", supply: true, home: "ITA", x: 620, y: 780, w: 84, h: 62 },

    FIN: { name: "Fenland", short: "FIN", terrain: "coast", x: 762, y: 145, w: 96, h: 78 },
    STP: { name: "Northgate", short: "STP", terrain: "coast", supply: true, home: "RUS", x: 898, y: 109, w: 104, h: 80 },
    MOS: { name: "Moskva", short: "MOS", terrain: "land", supply: true, home: "RUS", x: 949, y: 284, w: 104, h: 82 },
    WAR: { name: "Warsk", short: "WAR", terrain: "land", supply: true, home: "RUS", x: 781, y: 356, w: 90, h: 72 },
    UKR: { name: "Ukrana", short: "UKR", terrain: "land", x: 871, y: 462, w: 100, h: 74 },
    SEV: { name: "Sevast", short: "SEV", terrain: "coast", supply: true, home: "RUS", x: 962, y: 518, w: 98, h: 74 },
    ARM: { name: "Arman", short: "ARM", terrain: "coast", x: 1031, y: 655, w: 88, h: 68 },

    CON: { name: "Constant", short: "CON", terrain: "coast", supply: true, home: "TUR", x: 889, y: 706, w: 84, h: 64 },
    ANK: { name: "Ankara", short: "ANK", terrain: "coast", supply: true, home: "TUR", x: 980, y: 713, w: 86, h: 66 },
    SMY: { name: "Smyrna", short: "SMY", terrain: "coast", supply: true, home: "TUR", x: 944, y: 781, w: 86, h: 64 },
  };

  const EDGE_PAIRS = [
    ["NAT", "NTH"], ["NAT", "MID"], ["NAT", "HIG"], ["NAT", "KIN"], ["NAT", "SOU"], ["NAT", "BRS"],
    ["NTH", "HIG"], ["NTH", "KIN"], ["NTH", "SOU"], ["NTH", "BEL"], ["NTH", "HOL"], ["NTH", "KIE"], ["NTH", "DEN"], ["NTH", "NOR"], ["NTH", "BAL"],
    ["MID", "BRS"], ["MID", "GAS"], ["MID", "IBE"], ["MID", "WES"],
    ["WES", "IBE"], ["WES", "GAS"], ["WES", "MAR"], ["WES", "TYN"], ["WES", "TUN"],
    ["TYN", "MAR"], ["TYN", "VEN"], ["TYN", "ROM"], ["TYN", "NAP"], ["TYN", "TUN"], ["TYN", "ION"],
    ["ADR", "VEN"], ["ADR", "TRI"], ["ADR", "NAP"], ["ADR", "ION"], ["ADR", "AEG"],
    ["ION", "NAP"], ["ION", "TUN"], ["ION", "GRE"], ["ION", "CON"], ["ION", "AEG"],
    ["AEG", "GRE"], ["AEG", "CON"], ["AEG", "SMY"], ["AEG", "ANK"], ["AEG", "BUL"], ["AEG", "BLA"],
    ["BLA", "SEV"], ["BLA", "ANK"], ["BLA", "CON"], ["BLA", "RUM"], ["BLA", "BUL"], ["BLA", "ARM"],
    ["BAL", "KIE"], ["BAL", "BER"], ["BAL", "DEN"], ["BAL", "SWE"], ["BAL", "FIN"], ["BAL", "STP"],
    ["HIG", "KIN"], ["KIN", "SOU"],
    ["BRS", "PAR"], ["BRS", "GAS"], ["BRS", "BEL"], ["PAR", "GAS"], ["PAR", "MAR"], ["PAR", "BEL"], ["PAR", "RHI"],
    ["GAS", "MAR"], ["GAS", "IBE"], ["MAR", "VEN"], ["MAR", "MUN"],
    ["BEL", "HOL"], ["BEL", "RHI"], ["BEL", "KIE"], ["HOL", "KIE"], ["HOL", "RHI"], ["HOL", "DEN"],
    ["KIE", "DEN"], ["KIE", "BER"], ["KIE", "RHI"], ["DEN", "SWE"],
    ["SWE", "NOR"], ["SWE", "FIN"], ["NOR", "FIN"], ["NOR", "STP"], ["FIN", "STP"], ["FIN", "MOS"],
    ["BER", "RHI"], ["BER", "MUN"], ["BER", "SIL"], ["BER", "WAR"],
    ["RHI", "MUN"], ["MUN", "SIL"], ["MUN", "BOH"], ["MUN", "VIE"], ["MUN", "VEN"],
    ["SIL", "BOH"], ["SIL", "GAL"], ["SIL", "WAR"], ["BOH", "VIE"], ["BOH", "TRI"], ["BOH", "VEN"],
    ["VIE", "GAL"], ["VIE", "BUD"], ["VIE", "TRI"], ["BUD", "GAL"], ["BUD", "RUM"], ["BUD", "SER"], ["BUD", "TRI"],
    ["TRI", "SER"], ["TRI", "VEN"], ["VEN", "ROM"], ["ROM", "NAP"],
    ["WAR", "GAL"], ["WAR", "UKR"], ["WAR", "MOS"], ["MOS", "STP"], ["MOS", "UKR"], ["MOS", "SEV"],
    ["UKR", "SEV"], ["UKR", "RUM"], ["UKR", "GAL"], ["SEV", "RUM"], ["SEV", "ARM"],
    ["RUM", "GAL"], ["RUM", "BUL"], ["SER", "RUM"], ["SER", "BUL"], ["SER", "GRE"],
    ["BUL", "GRE"], ["BUL", "CON"], ["GRE", "CON"], ["CON", "ANK"], ["CON", "SMY"], ["ANK", "SMY"], ["ANK", "ARM"], ["SMY", "ARM"],
  ];

  const INITIAL_UNITS = [
    ["ALB", "fleet", "HIG"], ["ALB", "army", "KIN"], ["ALB", "fleet", "SOU"],
    ["FRN", "fleet", "BRS"], ["FRN", "army", "PAR"], ["FRN", "army", "MAR"],
    ["GER", "fleet", "KIE"], ["GER", "army", "BER"], ["GER", "army", "MUN"],
    ["AUS", "army", "VIE"], ["AUS", "army", "BUD"], ["AUS", "fleet", "TRI"],
    ["ITA", "army", "VEN"], ["ITA", "army", "ROM"], ["ITA", "fleet", "NAP"],
    ["RUS", "fleet", "STP"], ["RUS", "army", "MOS"], ["RUS", "army", "WAR"], ["RUS", "fleet", "SEV"],
    ["TUR", "fleet", "ANK"], ["TUR", "army", "CON"], ["TUR", "army", "SMY"],
  ];

  const state = {
    playerPower: "ALB",
    selectedUnitId: null,
    selectedDiplomacyTarget: "FRN",
    year: 1901,
    season: "Spring",
    phase: "orders",
    units: [],
    owners: {},
    orders: {},
    relations: {},
    log: [],
    winner: null,
    lastResolution: null,
  };

  const dom = {
    board: document.getElementById("board"),
    turnBadge: document.getElementById("turnBadge"),
    powerSelect: document.getElementById("powerSelect"),
    newGameBtn: document.getElementById("newGameBtn"),
    currentPowerMarker: document.getElementById("currentPowerMarker"),
    currentPowerName: document.getElementById("currentPowerName"),
    scoreStrip: document.getElementById("scoreStrip"),
    selectedPanel: document.getElementById("selectedPanel"),
    draftList: document.getElementById("draftList"),
    autoHoldBtn: document.getElementById("autoHoldBtn"),
    diplomacyTargets: document.getElementById("diplomacyTargets"),
    messageSelect: document.getElementById("messageSelect"),
    sendMessageBtn: document.getElementById("sendMessageBtn"),
    diplomacyStatus: document.getElementById("diplomacyStatus"),
    logList: document.getElementById("logList"),
    resolveBtn: document.getElementById("resolveBtn"),
    rulesBtn: document.getElementById("rulesBtn"),
    rulesDialog: document.getElementById("rulesDialog"),
  };

  for (const territory of Object.values(TERRITORIES)) {
    territory.neighbors = [];
  }

  for (const [a, b] of EDGE_PAIRS) {
    TERRITORIES[a].neighbors.push(b);
    TERRITORIES[b].neighbors.push(a);
  }

  function init() {
    hydratePowerSelect();
    resetGame("ALB");
    bindEvents();
  }

  function hydratePowerSelect() {
    dom.powerSelect.innerHTML = Object.entries(POWERS)
      .map(([id, power]) => `<option value="${id}">${power.zh} / ${power.name}</option>`)
      .join("");
  }

  function bindEvents() {
    dom.newGameBtn.addEventListener("click", () => resetGame(dom.powerSelect.value));
    dom.resolveBtn.addEventListener("click", submitAndResolve);
    dom.autoHoldBtn.addEventListener("click", autoHoldPlayerUnits);
    dom.sendMessageBtn.addEventListener("click", sendDiplomaticMessage);
    dom.rulesBtn.addEventListener("click", () => dom.rulesDialog.showModal());
  }

  function resetGame(playerPower) {
    state.playerPower = playerPower;
    state.selectedUnitId = null;
    state.selectedDiplomacyTarget = firstOtherPower(playerPower);
    state.year = 1901;
    state.season = "Spring";
    state.phase = "orders";
    state.winner = null;
    state.lastResolution = null;
    state.orders = {};
    state.owners = {};
    state.units = INITIAL_UNITS.map(([power, type, territory], index) => ({
      id: `${power}-${index + 1}`,
      power,
      type,
      territory,
    }));

    for (const [id, territory] of Object.entries(TERRITORIES)) {
      if (territory.supply) {
        state.owners[id] = territory.home || null;
      }
    }

    state.relations = {};
    for (const a of Object.keys(POWERS)) {
      state.relations[a] = {};
      for (const b of Object.keys(POWERS)) {
        if (a !== b) state.relations[a][b] = 0;
      }
    }

    state.log = [
      `你正在指挥${POWERS[playerPower].zh}。点击地图上的己方单位开始下令。`,
      "春季 1901：所有势力已经完成动员，AI 正在观察边境。",
    ];
    render();
  }

  function firstOtherPower(power) {
    return Object.keys(POWERS).find((id) => id !== power) || "FRN";
  }

  function submitAndResolve() {
    if (state.winner) {
      resetGame(state.playerPower);
      return;
    }

    autoHoldPlayerUnits(false);
    const aiOrders = {};
    for (const power of Object.keys(POWERS)) {
      if (power !== state.playerPower) {
        Object.assign(aiOrders, generateAiOrders(power));
      }
    }

    const allOrders = { ...state.orders, ...aiOrders };
    const report = resolveOrders(allOrders);
    state.lastResolution = report;
    state.orders = {};
    state.selectedUnitId = null;

    const movementSummary = summarizeResolution(report);
    state.log.unshift(...movementSummary);

    if (state.season === "Autumn") {
      const captureLines = updateSupplyOwnership();
      const adjustmentLines = autoAdjustUnits();
      state.log.unshift(...adjustmentLines.reverse());
      state.log.unshift(...captureLines.reverse());
      advanceSeason();
      checkVictory();
    } else {
      advanceSeason();
    }

    render();
  }

  function advanceSeason() {
    if (state.season === "Spring") {
      state.season = "Autumn";
    } else {
      state.season = "Spring";
      state.year += 1;
    }
  }

  function checkVictory() {
    const counts = supplyCounts();
    const [leader, centers] = Object.entries(counts).sort((a, b) => b[1] - a[1])[0];
    if (centers >= WIN_SUPPLIES) {
      state.winner = leader;
      state.log.unshift(`${POWERS[leader].zh}控制 ${centers} 个补给点，赢得战争。`);
    } else if (state.year > MAX_YEAR) {
      state.winner = leader;
      state.log.unshift(`${MAX_YEAR} 年结束，${POWERS[leader].zh}以 ${centers} 个补给点成为最终赢家。`);
    }

    if (state.winner) {
      dom.resolveBtn.textContent = "重新开始";
    }
  }

  function autoHoldPlayerUnits(shouldRender = true) {
    for (const unit of getUnitsByPower(state.playerPower)) {
      if (!state.orders[unit.id]) {
        state.orders[unit.id] = { type: "hold" };
      }
    }
    if (shouldRender) render();
  }

  function generateAiOrders(power) {
    const units = getUnitsByPower(power);
    const orders = {};
    const reservedTargets = new Set();
    const shuffledUnits = stableShuffle(units, `${state.year}-${state.season}-${power}`);

    for (const unit of shuffledUnits) {
      const candidates = getLegalMoveTargets(unit)
        .map((target) => ({ target, score: scoreAiTarget(power, unit, target) }))
        .sort((a, b) => b.score - a.score);

      const chosen = candidates.find((candidate) => {
        if (candidate.score < 2.4) return false;
        if (reservedTargets.has(candidate.target)) return false;
        return !isOwnOccupied(power, candidate.target);
      });

      if (chosen) {
        orders[unit.id] = { type: "move", to: chosen.target };
        reservedTargets.add(chosen.target);
      }
    }

    for (const unit of shuffledUnits) {
      if (orders[unit.id]) continue;
      const supportMove = bestSupportMove(power, unit, orders);
      if (supportMove) {
        orders[unit.id] = supportMove;
        continue;
      }
      const supportHold = bestSupportHold(power, unit);
      orders[unit.id] = supportHold || { type: "hold" };
    }

    return orders;
  }

  function scoreAiTarget(power, unit, targetId) {
    const target = TERRITORIES[targetId];
    const occupant = unitAt(targetId);
    const owner = state.owners[targetId];
    let score = 0;

    if (target.terrain === "sea") {
      score += adjacentEnemySupplyScore(power, targetId) > 0 ? 1.6 : -0.8;
    }

    if (target.supply) {
      if (owner === power) score += 0.5;
      else if (!owner) score += 7.5;
      else score += 8.5;
    }

    if (occupant && occupant.power !== power) {
      score += 4.2;
      score += hostilityToward(power, occupant.power);
    }

    if (owner && owner !== power) {
      score += hostilityToward(power, owner) * 0.7;
    }

    score += adjacentEnemySupplyScore(power, targetId) * 0.45;
    score += Math.sin(hashString(`${power}-${unit.id}-${targetId}-${state.year}`)) * 0.75;

    if (isThreatenedByEnemy(power, unit.territory)) score += 0.6;
    return score;
  }

  function hostilityToward(power, otherPower) {
    if (!otherPower || otherPower === power) return 0;
    const relation = state.relations[power]?.[otherPower] || 0;
    return -relation;
  }

  function adjacentEnemySupplyScore(power, territoryId) {
    return TERRITORIES[territoryId].neighbors.reduce((sum, neighborId) => {
      const owner = state.owners[neighborId];
      if (owner && owner !== power) return sum + 1;
      return sum;
    }, 0);
  }

  function isThreatenedByEnemy(power, territoryId) {
    return TERRITORIES[territoryId].neighbors.some((neighborId) => {
      const unit = unitAt(neighborId);
      return unit && unit.power !== power && canMove(unit, territoryId);
    });
  }

  function bestSupportMove(power, supporter, draftedOrders) {
    let best = null;
    for (const [unitId, order] of Object.entries(draftedOrders)) {
      if (order.type !== "move") continue;
      const movingUnit = state.units.find((unit) => unit.id === unitId);
      if (!movingUnit || movingUnit.power !== power || movingUnit.id === supporter.id) continue;
      if (!canSupportMove(supporter, movingUnit.territory, order.to)) continue;
      const targetOwner = state.owners[order.to];
      const value = (TERRITORIES[order.to].supply ? 4 : 1) + (targetOwner && targetOwner !== power ? 3 : 0);
      if (!best || value > best.value) {
        best = { value, order: { type: "supportMove", from: movingUnit.territory, to: order.to } };
      }
    }
    return best?.order || null;
  }

  function bestSupportHold(power, supporter) {
    let best = null;
    for (const neighborId of TERRITORIES[supporter.territory].neighbors) {
      const targetUnit = unitAt(neighborId);
      if (!targetUnit || targetUnit.power !== power) continue;
      if (!canMove(supporter, neighborId)) continue;
      const pressure = enemyMovePressure(power, neighborId);
      const supplyBonus = TERRITORIES[neighborId].supply ? 1.5 : 0;
      const value = pressure + supplyBonus;
      if (value > 1.7 && (!best || value > best.value)) {
        best = { value, order: { type: "supportHold", target: neighborId } };
      }
    }
    return best?.order || null;
  }

  function enemyMovePressure(power, territoryId) {
    return TERRITORIES[territoryId].neighbors.reduce((count, neighborId) => {
      const unit = unitAt(neighborId);
      return unit && unit.power !== power && canMove(unit, territoryId) ? count + 1 : count;
    }, 0);
  }

  function resolveOrders(rawOrders) {
    const originalUnits = state.units.map((unit) => ({ ...unit }));
    const originalByTerritory = new Map(originalUnits.map((unit) => [unit.territory, unit]));
    const completeOrders = {};
    const messages = [];

    for (const unit of originalUnits) {
      const order = rawOrders[unit.id] || { type: "hold" };
      completeOrders[unit.id] = normalizeOrder(unit, order);
    }

    const attacksByTerritory = buildAttacksByTerritory(originalUnits, completeOrders);
    const supports = validateSupports(originalUnits, completeOrders, attacksByTerritory);
    const strengths = buildStrengths(originalUnits, completeOrders, supports);
    const blockedMoves = findHeadToHeadBlocks(originalUnits, completeOrders, strengths.moveStrength);
    const attacksByTarget = new Map();

    for (const unit of originalUnits) {
      const order = completeOrders[unit.id];
      if (order.type !== "move" || blockedMoves.has(unit.id)) continue;
      if (!attacksByTarget.has(order.to)) attacksByTarget.set(order.to, []);
      attacksByTarget.get(order.to).push({
        unit,
        to: order.to,
        strength: strengths.moveStrength.get(unit.id) || 1,
      });
    }

    const movingUnitIds = new Set(
      originalUnits
        .filter((unit) => completeOrders[unit.id].type === "move" && !blockedMoves.has(unit.id))
        .map((unit) => unit.id)
    );
    const successfulMoves = new Map();
    const dislodgedUnitIds = new Set();

    for (const [targetId, attacks] of attacksByTarget.entries()) {
      attacks.sort((a, b) => b.strength - a.strength);
      const top = attacks[0];
      const tied = attacks[1] && attacks[1].strength === top.strength;
      if (tied) {
        messages.push(`${territoryName(targetId)}爆发僵持，所有进攻都被挡回。`);
        continue;
      }

      const defender = originalByTerritory.get(targetId);
      const defenderStays = defender && !movingUnitIds.has(defender.id);
      const defense = defenderStays ? strengths.defenseStrength.get(targetId) || 1 : 0;

      if (defenderStays && defender.power === top.unit.power) {
        messages.push(`${unitLabel(top.unit)}无法进入己方占据的${territoryName(targetId)}。`);
        continue;
      }

      if (defenderStays && top.strength <= defense) {
        messages.push(`${unitLabel(top.unit)}进攻${territoryName(targetId)}失败：${top.strength} 对 ${defense}。`);
        continue;
      }

      successfulMoves.set(top.unit.id, targetId);
      if (defenderStays) {
        dislodgedUnitIds.add(defender.id);
        messages.push(`${unitLabel(top.unit)}攻入${territoryName(targetId)}，击退${unitLabel(defender)}。`);
      } else {
        messages.push(`${unitLabel(top.unit)}进入${territoryName(targetId)}。`);
      }
    }

    const successfulDestinations = new Map();
    for (const [unitId, targetId] of successfulMoves.entries()) {
      successfulDestinations.set(targetId, unitId);
    }

    const nextUnits = [];
    const casualties = [];

    for (const unit of originalUnits) {
      if (dislodgedUnitIds.has(unit.id)) {
        casualties.push(unit);
        continue;
      }

      if (successfulMoves.has(unit.id)) {
        nextUnits.push({ ...unit, territory: successfulMoves.get(unit.id) });
        continue;
      }

      const order = completeOrders[unit.id];
      if (order.type === "move" && successfulDestinations.has(unit.territory)) {
        casualties.push(unit);
        messages.push(`${unitLabel(unit)}未能返回${territoryName(unit.territory)}，部队溃散。`);
        continue;
      }

      nextUnits.push({ ...unit });
    }

    state.units = dedupeUnits(nextUnits);

    return {
      orders: completeOrders,
      supports,
      successfulMoves,
      blockedMoves,
      casualties,
      messages,
    };
  }

  function normalizeOrder(unit, order) {
    if (order.type === "move" && canMove(unit, order.to)) {
      return { type: "move", to: order.to };
    }

    if (order.type === "supportHold") {
      const targetUnit = unitAt(order.target);
      if (targetUnit && targetUnit.power === unit.power && canMove(unit, order.target)) {
        return { type: "supportHold", target: order.target };
      }
    }

    if (order.type === "supportMove") {
      const sourceUnit = unitAt(order.from);
      if (sourceUnit && sourceUnit.power === unit.power && canSupportMove(unit, order.from, order.to)) {
        return { type: "supportMove", from: order.from, to: order.to };
      }
    }

    return { type: "hold" };
  }

  function buildAttacksByTerritory(units, orders) {
    const attacks = new Map();
    for (const unit of units) {
      const order = orders[unit.id];
      if (order.type !== "move") continue;
      if (!attacks.has(order.to)) attacks.set(order.to, []);
      attacks.get(order.to).push(unit);
    }
    return attacks;
  }

  function validateSupports(units, orders, attacksByTerritory) {
    const supportMove = new Map();
    const supportHold = new Map();
    const supportMessages = [];

    for (const supporter of units) {
      const order = orders[supporter.id];
      if (!order.type.startsWith("support")) continue;
      if (isSupportCut(supporter, order, attacksByTerritory)) {
        supportMessages.push(`${unitLabel(supporter)}的支援被切断。`);
        continue;
      }

      if (order.type === "supportHold") {
        const targetUnit = unitAt(order.target);
        const targetOrder = targetUnit ? orders[targetUnit.id] : null;
        if (!targetUnit || targetUnit.power !== supporter.power || targetOrder?.type === "move") continue;
        supportHold.set(order.target, (supportHold.get(order.target) || 0) + 1);
        continue;
      }

      if (order.type === "supportMove") {
        const sourceUnit = unitAt(order.from);
        if (!sourceUnit || sourceUnit.power !== supporter.power) continue;
        const sourceOrder = orders[sourceUnit.id];
        if (!sourceOrder || sourceOrder.type !== "move" || sourceOrder.to !== order.to) continue;
        const key = `${order.from}->${order.to}`;
        supportMove.set(key, (supportMove.get(key) || 0) + 1);
      }
    }

    return { supportMove, supportHold, messages: supportMessages };
  }

  function isSupportCut(supporter, order, attacksByTerritory) {
    const incoming = attacksByTerritory.get(supporter.territory) || [];
    return incoming.some((attacker) => {
      if (attacker.power === supporter.power) return false;
      if (order.type === "supportMove" && attacker.territory === order.to) return false;
      if (order.type === "supportHold" && attacker.territory === order.target) return false;
      return true;
    });
  }

  function buildStrengths(units, orders, supports) {
    const moveStrength = new Map();
    const defenseStrength = new Map();

    for (const unit of units) {
      const order = orders[unit.id];
      if (order.type === "move") {
        const key = `${unit.territory}->${order.to}`;
        moveStrength.set(unit.id, 1 + (supports.supportMove.get(key) || 0));
      }
      defenseStrength.set(unit.territory, 1 + (supports.supportHold.get(unit.territory) || 0));
    }

    return { moveStrength, defenseStrength };
  }

  function findHeadToHeadBlocks(units, orders, moveStrength) {
    const byOrigin = new Map(units.map((unit) => [unit.territory, unit]));
    const blocked = new Set();

    for (const unit of units) {
      const order = orders[unit.id];
      if (order.type !== "move") continue;
      const targetUnit = byOrigin.get(order.to);
      if (!targetUnit) continue;
      const reverseOrder = orders[targetUnit.id];
      if (!reverseOrder || reverseOrder.type !== "move" || reverseOrder.to !== unit.territory) continue;

      const a = moveStrength.get(unit.id) || 1;
      const b = moveStrength.get(targetUnit.id) || 1;
      if (a === b) {
        blocked.add(unit.id);
        blocked.add(targetUnit.id);
      } else if (a < b) {
        blocked.add(unit.id);
      } else {
        blocked.add(targetUnit.id);
      }
    }

    return blocked;
  }

  function dedupeUnits(units) {
    const seen = new Set();
    return units.filter((unit) => {
      if (seen.has(unit.territory)) return false;
      seen.add(unit.territory);
      return true;
    });
  }

  function summarizeResolution(report) {
    const lines = [];
    lines.push(`${seasonZh(state.season)} ${state.year} 结算完成。`);
    lines.push(...report.supports.messages);
    lines.push(...report.messages);
    if (report.casualties.length) {
      lines.push(`损失：${report.casualties.map(unitLabel).join("，")}。`);
    }
    return lines.slice(0, 12);
  }

  function updateSupplyOwnership() {
    const lines = [];
    for (const unit of state.units) {
      const territory = TERRITORIES[unit.territory];
      if (!territory.supply) continue;
      if (state.owners[unit.territory] !== unit.power) {
        state.owners[unit.territory] = unit.power;
        lines.push(`${POWERS[unit.power].zh}夺取${territoryName(unit.territory)}。`);
      }
    }
    return lines.length ? lines : ["秋季补给统计：没有新的补给点易手。"];
  }

  function autoAdjustUnits() {
    const lines = [];
    const counts = supplyCounts();

    for (const power of Object.keys(POWERS)) {
      const powerUnits = getUnitsByPower(power);
      const targetCount = counts[power] || 0;

      if (targetCount > powerUnits.length) {
        const builds = buildUnits(power, targetCount - powerUnits.length);
        if (builds.length) {
          lines.push(`${POWERS[power].zh}增援：${builds.map(unitLabel).join("，")}。`);
        }
      }

      if (targetCount < getUnitsByPower(power).length) {
        const removed = removeUnits(power, getUnitsByPower(power).length - targetCount);
        if (removed.length) {
          lines.push(`${POWERS[power].zh}补给不足，裁撤${removed.map(unitLabel).join("，")}。`);
        }
      }
    }

    return lines.length ? lines : ["冬季调整：各势力兵力维持不变。"];
  }

  function buildUnits(power, count) {
    const occupied = new Set(state.units.map((unit) => unit.territory));
    const homeCenters = Object.entries(TERRITORIES)
      .filter(([, territory]) => territory.home === power)
      .map(([id]) => id)
      .filter((id) => state.owners[id] === power && !occupied.has(id));
    const built = [];

    for (const territoryId of homeCenters.slice(0, count)) {
      const unit = {
        id: `${power}-${Date.now()}-${Math.floor(Math.random() * 10000)}`,
        power,
        type: preferredBuildType(power, territoryId),
        territory: territoryId,
      };
      state.units.push(unit);
      built.push(unit);
      occupied.add(territoryId);
    }

    return built;
  }

  function preferredBuildType(power, territoryId) {
    const territory = TERRITORIES[territoryId];
    if (territory.terrain === "land") return "army";
    const fleets = getUnitsByPower(power).filter((unit) => unit.type === "fleet").length;
    const armies = getUnitsByPower(power).filter((unit) => unit.type === "army").length;
    return fleets <= armies ? "fleet" : "army";
  }

  function removeUnits(power, count) {
    const candidates = getUnitsByPower(power)
      .slice()
      .sort((a, b) => unitRemovalScore(b) - unitRemovalScore(a));
    const removed = candidates.slice(0, count);
    const removedIds = new Set(removed.map((unit) => unit.id));
    state.units = state.units.filter((unit) => !removedIds.has(unit.id));
    return removed;
  }

  function unitRemovalScore(unit) {
    const owner = state.owners[unit.territory];
    const territory = TERRITORIES[unit.territory];
    let score = 0;
    if (!territory.supply) score += 4;
    if (owner !== unit.power) score += 3;
    score += TERRITORIES[unit.territory].neighbors.filter((id) => state.owners[id] === unit.power).length * -0.3;
    return score + Math.random() * 0.1;
  }

  function render() {
    dom.powerSelect.value = state.playerPower;
    dom.turnBadge.textContent = `${state.season} ${state.year} Orders`;
    dom.resolveBtn.textContent = state.winner ? "重新开始" : "提交并结算";
    renderCurrentPower();
    renderBoard();
    renderSelectedPanel();
    renderDraftList();
    renderDiplomacy();
    renderLog();
  }

  function renderCurrentPower() {
    const player = POWERS[state.playerPower];
    dom.currentPowerMarker.style.background = player.color;
    dom.currentPowerName.textContent = `${player.zh} / ${player.name}`;

    const counts = supplyCounts();
    dom.scoreStrip.innerHTML = Object.entries(POWERS)
      .map(([id, power]) => {
        const units = getUnitsByPower(id).length;
        return `<span class="score-pill" style="background:${power.color};color:${power.text}" title="${power.zh}">
          ${id} ${counts[id] || 0}/${units}
        </span>`;
      })
      .join("");
  }

  function renderBoard() {
    const activeUnit = selectedUnit();
    const legalTargets = activeUnit ? new Set(getLegalMoveTargets(activeUnit)) : new Set();
    const orderArrows = renderOrderArrows();

    dom.board.innerHTML = `
      <defs>
        <marker id="arrowHead" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#b73525"></path>
        </marker>
        <marker id="supportHead" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#216b79"></path>
        </marker>
        <radialGradient id="paperGlow" cx="50%" cy="45%" r="70%">
          <stop offset="0%" stop-color="#fff8e6"></stop>
          <stop offset="100%" stop-color="#e2d3b7"></stop>
        </radialGradient>
      </defs>
      <rect x="18" y="18" width="1064" height="784" rx="14" fill="url(#paperGlow)" stroke="#aa3329" stroke-width="4"></rect>
      <rect x="32" y="32" width="1036" height="756" rx="8" fill="none" stroke="#aa3329" stroke-width="2"></rect>
      ${renderRoutes()}
      ${renderTerritories(legalTargets)}
      ${orderArrows}
      ${renderUnits()}
    `;

    dom.board.querySelectorAll("[data-territory]").forEach((element) => {
      element.addEventListener("click", () => handleTerritoryClick(element.dataset.territory));
    });

    dom.board.querySelectorAll("[data-unit]").forEach((element) => {
      element.addEventListener("click", (event) => {
        event.stopPropagation();
        handleUnitClick(element.dataset.unit);
      });
    });
  }

  function renderRoutes() {
    return EDGE_PAIRS.map(([a, b]) => {
      const ta = TERRITORIES[a];
      const tb = TERRITORIES[b];
      const isSea = ta.terrain === "sea" || tb.terrain === "sea";
      return `<line class="route ${isSea ? "route-sea" : ""}" x1="${ta.x}" y1="${ta.y}" x2="${tb.x}" y2="${tb.y}"></line>`;
    }).join("");
  }

  function renderTerritories(legalTargets) {
    const sea = [];
    const land = [];

    for (const [id, territory] of Object.entries(TERRITORIES)) {
      const owner = territory.supply ? state.owners[id] : null;
      const ownerColor = owner ? POWERS[owner].color : null;
      const selectedClass = selectedUnit()?.territory === id ? " is-selected" : "";
      const targetClass = legalTargets.has(id) ? " is-target" : "";
      const terrainClass = `territory-${territory.terrain}`;
      const region = `
        <g data-territory="${id}">
          <path class="territory-region ${terrainClass}${selectedClass}${targetClass}" d="${blobPath(id)}"></path>
          ${ownerColor ? `<path class="owner-wash" d="${blobPath(id, 0.82)}" fill="${ownerColor}"></path>` : ""}
          ${territory.supply ? `<polygon class="supply-star" points="${starPoints(territory.x - 22, territory.y + 22, 8, 4)}"></polygon>` : ""}
          <text class="${territory.terrain === "sea" ? "terrain-label" : "territory-label"}" x="${territory.x}" y="${territory.y + 5}">${territory.short}</text>
        </g>
      `;
      if (territory.terrain === "sea") sea.push(region);
      else land.push(region);
    }

    return sea.join("") + land.join("");
  }

  function renderUnits() {
    return state.units.map((unit) => {
      const territory = TERRITORIES[unit.territory];
      const power = POWERS[unit.power];
      const isSelected = unit.id === state.selectedUnitId;
      const yOffset = unit.type === "fleet" ? -2 : 0;
      const token = unit.type === "fleet"
        ? `<path class="unit-inner" d="M ${territory.x - 22} ${territory.y + 8} L ${territory.x - 10} ${territory.y - 14} L ${territory.x + 21} ${territory.y - 14} L ${territory.x + 30} ${territory.y + 8} Z"></path>`
        : `<circle class="unit-inner" cx="${territory.x}" cy="${territory.y}" r="23"></circle>`;

      return `
        <g class="unit-token" data-unit="${unit.id}" transform="${isSelected ? "scale(1.08)" : ""}" style="transform-origin:${territory.x}px ${territory.y}px">
          <circle class="unit-ring" cx="${territory.x}" cy="${territory.y}" r="28" fill="${power.color}"></circle>
          ${token}
          <text class="unit-letter" x="${territory.x}" y="${territory.y + yOffset}">${unit.type === "fleet" ? "F" : "A"}</text>
          <rect class="unit-power-tag" x="${territory.x + 24}" y="${territory.y + 10}" width="38" height="19" rx="8"></rect>
          <text class="unit-power-text" x="${territory.x + 43}" y="${territory.y + 20}">${unit.power}</text>
        </g>
      `;
    }).join("");
  }

  function renderOrderArrows() {
    const arrows = [];
    for (const [unitId, order] of Object.entries(state.orders)) {
      const unit = state.units.find((candidate) => candidate.id === unitId);
      if (!unit) continue;
      if (order.type === "move") {
        arrows.push(arrowPath(unit.territory, order.to, "move-arrow"));
      }
      if (order.type === "supportHold") {
        arrows.push(arrowPath(unit.territory, order.target, "support-arrow"));
      }
      if (order.type === "supportMove") {
        arrows.push(arrowPath(unit.territory, order.to, "support-arrow"));
      }
    }
    return arrows.join("");
  }

  function arrowPath(fromId, toId, className) {
    const from = TERRITORIES[fromId];
    const to = TERRITORIES[toId];
    const mx = (from.x + to.x) / 2;
    const my = (from.y + to.y) / 2 - 18;
    return `<path class="${className}" d="M ${from.x} ${from.y} Q ${mx} ${my} ${to.x} ${to.y}"></path>`;
  }

  function renderSelectedPanel() {
    const unit = selectedUnit();
    if (!unit) {
      dom.selectedPanel.className = "selected-panel subtle";
      dom.selectedPanel.innerHTML = "点击你的单位查看可用命令。地图上浅金描边的地区是移动目标。";
      return;
    }

    const currentOrder = state.orders[unit.id] || { type: "hold" };
    const buttons = legalOrdersForUnit(unit).map((order) => {
      const isCurrent = orderKey(order) === orderKey(currentOrder);
      return `<button class="order-button ${isCurrent ? "current" : ""}" type="button" data-order='${JSON.stringify(order)}'>
        ${describeOrder(order, unit)}
      </button>`;
    }).join("");

    dom.selectedPanel.className = "selected-panel";
    dom.selectedPanel.innerHTML = `
      <div class="unit-card">
        <h3>${unitLabel(unit)}</h3>
        <div class="subtle">${territoryName(unit.territory)}，${unit.type === "fleet" ? "舰队" : "陆军"}</div>
        <div class="order-grid">${buttons}</div>
      </div>
    `;

    dom.selectedPanel.querySelectorAll("[data-order]").forEach((button) => {
      button.addEventListener("click", () => {
        state.orders[unit.id] = JSON.parse(button.dataset.order);
        render();
      });
    });
  }

  function renderDraftList() {
    const playerUnits = getUnitsByPower(state.playerPower);
    if (!playerUnits.length) {
      dom.draftList.innerHTML = `<div class="empty-state">你的势力已经没有单位。可以继续观战或新开局。</div>`;
      return;
    }

    dom.draftList.innerHTML = playerUnits.map((unit) => {
      const order = state.orders[unit.id] || { type: "hold" };
      return `<div class="draft-item">
        <strong>${territoryName(unit.territory)}</strong>
        <div>${describeOrder(order, unit)}</div>
      </div>`;
    }).join("");
  }

  function renderDiplomacy() {
    dom.diplomacyTargets.innerHTML = Object.entries(POWERS)
      .filter(([id]) => id !== state.playerPower)
      .map(([id, power]) => {
        const relation = state.relations[id][state.playerPower] || 0;
        const selected = id === state.selectedDiplomacyTarget ? "selected" : "";
        return `<button class="target-pill ${selected}" type="button" data-diplomacy="${id}" style="background:${power.color};color:${power.text}">
          ${id} ${relation > 0 ? "+" : ""}${relation}
        </button>`;
      })
      .join("");

    dom.diplomacyTargets.querySelectorAll("[data-diplomacy]").forEach((button) => {
      button.addEventListener("click", () => {
        state.selectedDiplomacyTarget = button.dataset.diplomacy;
        renderDiplomacy();
      });
    });
  }

  function renderLog() {
    dom.logList.innerHTML = state.log
      .slice(0, 18)
      .map((line) => `<div class="log-item">${escapeHtml(line)}</div>`)
      .join("");
  }

  function sendDiplomaticMessage() {
    const target = state.selectedDiplomacyTarget;
    const message = dom.messageSelect.value;
    const deltaByMessage = { truce: 1, border: -1, pressure: -2 };
    const delta = deltaByMessage[message] || 0;
    const oldValue = state.relations[target][state.playerPower] || 0;
    const nextValue = clamp(oldValue + delta, -3, 3);
    state.relations[target][state.playerPower] = nextValue;
    state.relations[state.playerPower][target] = nextValue;

    const text = {
      truce: "提议互不进攻",
      border: "要求对方远离边境",
      pressure: "发出威胁",
    }[message];
    state.log.unshift(`你向${POWERS[target].zh}${text}。外交态度变为 ${nextValue > 0 ? "+" : ""}${nextValue}。`);
    dom.diplomacyStatus.textContent = `${POWERS[target].zh}的态度现在是 ${nextValue > 0 ? "+" : ""}${nextValue}。`;
    render();
  }

  function handleUnitClick(unitId) {
    const unit = state.units.find((candidate) => candidate.id === unitId);
    if (!unit) return;
    if (unit.power !== state.playerPower) {
      state.log.unshift(`${unitLabel(unit)}属于 AI 势力，无法直接下令。`);
      renderLog();
      return;
    }
    state.selectedUnitId = unitId;
    render();
  }

  function handleTerritoryClick(territoryId) {
    const ownUnit = state.units.find((unit) => unit.territory === territoryId && unit.power === state.playerPower);
    if (ownUnit) {
      state.selectedUnitId = ownUnit.id;
      render();
      return;
    }

    const unit = selectedUnit();
    if (!unit) return;
    if (getLegalMoveTargets(unit).includes(territoryId)) {
      state.orders[unit.id] = { type: "move", to: territoryId };
      render();
    }
  }

  function legalOrdersForUnit(unit) {
    const orders = [{ type: "hold" }];
    for (const target of getLegalMoveTargets(unit)) {
      orders.push({ type: "move", to: target });
    }

    for (const neighborId of TERRITORIES[unit.territory].neighbors) {
      const targetUnit = unitAt(neighborId);
      if (targetUnit && targetUnit.power === unit.power && canMove(unit, neighborId)) {
        orders.push({ type: "supportHold", target: neighborId });
      }
    }

    for (const friend of getUnitsByPower(unit.power)) {
      if (friend.id === unit.id) continue;
      for (const target of getLegalMoveTargets(friend)) {
        if (canSupportMove(unit, friend.territory, target)) {
          orders.push({ type: "supportMove", from: friend.territory, to: target });
        }
      }
    }

    return uniqueOrders(orders);
  }

  function uniqueOrders(orders) {
    const seen = new Set();
    return orders.filter((order) => {
      const key = orderKey(order);
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }

  function orderKey(order) {
    if (order.type === "move") return `move:${order.to}`;
    if (order.type === "supportHold") return `supportHold:${order.target}`;
    if (order.type === "supportMove") return `supportMove:${order.from}:${order.to}`;
    return "hold";
  }

  function describeOrder(order, unit) {
    if (order.type === "move") return `移动到 ${territoryName(order.to)}`;
    if (order.type === "supportHold") return `支援 ${territoryName(order.target)} 驻守`;
    if (order.type === "supportMove") return `支援 ${territoryName(order.from)} 进攻 ${territoryName(order.to)}`;
    return `驻守 ${territoryName(unit.territory)}`;
  }

  function selectedUnit() {
    return state.units.find((unit) => unit.id === state.selectedUnitId) || null;
  }

  function getUnitsByPower(power) {
    return state.units.filter((unit) => unit.power === power);
  }

  function unitAt(territoryId) {
    return state.units.find((unit) => unit.territory === territoryId) || null;
  }

  function isOwnOccupied(power, territoryId) {
    const occupant = unitAt(territoryId);
    return Boolean(occupant && occupant.power === power);
  }

  function getLegalMoveTargets(unit) {
    return TERRITORIES[unit.territory].neighbors.filter((targetId) => {
      if (!canMove(unit, targetId)) return false;
      const occupant = unitAt(targetId);
      return !occupant || occupant.power !== unit.power;
    });
  }

  function canMove(unit, targetId) {
    if (!targetId || !TERRITORIES[targetId]) return false;
    if (!TERRITORIES[unit.territory].neighbors.includes(targetId)) return false;
    const terrain = TERRITORIES[targetId].terrain;
    if (unit.type === "army") return terrain !== "sea";
    return terrain !== "land";
  }

  function canSupportMove(supporter, fromId, toId) {
    if (supporter.territory === fromId) return false;
    if (!TERRITORIES[fromId]?.neighbors.includes(toId)) return false;
    return canMove(supporter, toId);
  }

  function supplyCounts() {
    const counts = Object.fromEntries(Object.keys(POWERS).map((id) => [id, 0]));
    for (const owner of Object.values(state.owners)) {
      if (owner) counts[owner] += 1;
    }
    return counts;
  }

  function territoryName(id) {
    return TERRITORIES[id]?.name || id;
  }

  function unitLabel(unit) {
    const type = unit.type === "fleet" ? "舰队" : "陆军";
    return `${POWERS[unit.power].zh}${type}(${territoryName(unit.territory)})`;
  }

  function seasonZh(season) {
    return season === "Spring" ? "春季" : "秋季";
  }

  function blobPath(id, scale = 1) {
    const territory = TERRITORIES[id];
    const points = blobPoints(id, scale);
    return `M ${points.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(" L ")} Z`;
  }

  function blobPoints(id, scale = 1) {
    const territory = TERRITORIES[id];
    const count = territory.terrain === "sea" ? 13 : 9;
    const points = [];
    const seed = hashString(id);
    const rx = (territory.w || 84) * 0.5 * scale;
    const ry = (territory.h || 64) * 0.5 * scale;

    for (let i = 0; i < count; i += 1) {
      const angle = (Math.PI * 2 * i) / count - Math.PI / 2;
      const wobble = 0.86 + pseudo(seed + i * 23) * 0.24;
      const x = territory.x + Math.cos(angle) * rx * wobble;
      const y = territory.y + Math.sin(angle) * ry * wobble;
      points.push([x, y]);
    }
    return points;
  }

  function starPoints(cx, cy, outer, inner) {
    const points = [];
    for (let i = 0; i < 10; i += 1) {
      const radius = i % 2 === 0 ? outer : inner;
      const angle = -Math.PI / 2 + (i * Math.PI) / 5;
      points.push(`${(cx + Math.cos(angle) * radius).toFixed(1)},${(cy + Math.sin(angle) * radius).toFixed(1)}`);
    }
    return points.join(" ");
  }

  function hashString(value) {
    let hash = 0;
    for (let i = 0; i < value.length; i += 1) {
      hash = (hash << 5) - hash + value.charCodeAt(i);
      hash |= 0;
    }
    return Math.abs(hash);
  }

  function pseudo(seed) {
    const x = Math.sin(seed * 12.9898) * 43758.5453;
    return x - Math.floor(x);
  }

  function stableShuffle(items, seedText) {
    return items
      .map((item) => ({ item, sort: pseudo(hashString(`${seedText}-${item.id}`)) }))
      .sort((a, b) => a.sort - b.sort)
      .map(({ item }) => item);
  }

  function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }

  function escapeHtml(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  init();
})();
