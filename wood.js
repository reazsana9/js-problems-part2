/**
 * chair --> 3 cft
 * table --> 10 cft
 * bed --> 50 cft
 */

function woodQuantity(chairQuantity, tableQuantity, bedQuantity) {
    const perChairWood = 3;
    const perTableWood = 10;
    const perBedWood = 50;

    const ChairTotalWood = chairQuantity * perChairWood;
    const TableTotalWood = tableQuantity * perTableWood;
    const BedTotalWood = bedQuantity * perBedWood;

    const totalWood = ChairTotalWood + TableTotalWood + BedTotalWood;
    return totalWood;
}

const Wood = woodQuantity(0, 0, 1);
console.log('wood needed', Wood);

/**
 * Shirt price --> 500
 * pant price --> 300
 * shoe price --> 900
 * 
 */