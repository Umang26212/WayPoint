const destinationData = require("./destinationData.js");

const generateItinerary = async ({
    destination,
    days,
    travelers,
    budget,
    interests,
    listing
}) => {

    const destinationKey = destination
        .toLowerCase()
        .trim();

    const data = destinationData[destinationKey];

    // Destination is not supported by our smart planner yet
    if (!data || !data.circuits) {
        return {
            itinerary: []
        };
    }

    const numberOfDays = Number(days);
    const totalBudget = Number(budget) || 0;
    const travelerCount = Number(travelers) || 1;

    /*
     * ------------------------------------------------------------
     * INTERESTS
     * ------------------------------------------------------------
     */

    const interestList = (interests || "")
        .toLowerCase()
        .split(",")
        .map(item => item.trim())
        .filter(Boolean);


    /*
     * ------------------------------------------------------------
     * BUDGET PREFERENCE
     * ------------------------------------------------------------
     *
     * Budget is only a preference signal.
     * We are NOT calculating exact travel costs.
     */

    let budgetPreference = "medium";

    const budgetPerTraveler =
        totalBudget / travelerCount;

    if (budgetPerTraveler < 10000) {
        budgetPreference = "low";
    } else if (budgetPerTraveler >= 25000) {
        budgetPreference = "high";
    }


    /*
     * ------------------------------------------------------------
     * SCORE CIRCUITS
     * ------------------------------------------------------------
     */

    const scoredCircuits = data.circuits.map(circuit => {

        let score = 0;


        /*
         * INTEREST MATCHING
         */

        circuit.bestFor.forEach(category => {

            if (interestList.includes(category)) {
                score += 10;
            }

        });


        /*
         * BONUS FOR MULTIPLE INTEREST MATCHES
         */

        const matchedInterests = circuit.bestFor.filter(category =>
            interestList.includes(category)
        );

        if (matchedInterests.length >= 2) {
            score += 5;
        }


        /*
         * BUDGET MATCHING
         *
         * Smaller influence than interests.
         */

        if (circuit.budgetLevel === budgetPreference) {
            score += 2;
        }


        /*
         * TRIP LENGTH COMPATIBILITY
         */

        if (
            numberOfDays >= circuit.tripLength.min &&
            numberOfDays <= circuit.tripLength.max
        ) {
            score += 4;
        }


        return {
            ...circuit,
            score
        };

    });


    /*
     * ------------------------------------------------------------
     * SORT BY SCORE
     * ------------------------------------------------------------
     */

    scoredCircuits.sort((a, b) => b.score - a.score);


    /*
     * ------------------------------------------------------------
     * DETERMINE NUMBER OF SIGHTSEEING DAYS
     * ------------------------------------------------------------
     */

    let sightseeingDays;

    if (numberOfDays === 1) {

        sightseeingDays = 1;

    } else if (numberOfDays === 2) {

        sightseeingDays = 2;

    } else if (numberOfDays === 3) {

        sightseeingDays = 3;

    } else if (numberOfDays === 4) {

        sightseeingDays = 3;

    } else {

        sightseeingDays = 4;

    }


    sightseeingDays = Math.min(
        sightseeingDays,
        scoredCircuits.length
    );


    /*
     * ------------------------------------------------------------
     * SELECT CIRCUITS
     * ------------------------------------------------------------
     *
     * Start with the highest-scoring circuit.
     *
     * After that, prefer circuits that:
     *
     * 1. Are not the same route group.
     * 2. Do not unnecessarily repeat high intensity.
     * 3. Are compatible with the trip length.
     */

    const selectedCircuits = [];

    for (const circuit of scoredCircuits) {

        if (selectedCircuits.length >= sightseeingDays) {
            break;
        }


        /*
         * Check whether this route group has already
         * been selected.
         */
        const sameRouteAlreadySelected =
            selectedCircuits.some(selected =>
                selected.routeGroup === circuit.routeGroup
            );


        if (sameRouteAlreadySelected) {
            continue;
        }


        selectedCircuits.push(circuit);

    }


    /*
     * ------------------------------------------------------------
     * CREATE EMPTY DAYS
     * ------------------------------------------------------------
     */

    const itinerary = Array.from(
        { length: numberOfDays },
        (_, index) => ({
            day: index + 1,
            activities: []
        })
    );


    /*
     * ------------------------------------------------------------
     * ROUTE-AWARE DAY ORDER
     * ------------------------------------------------------------
     *
     * We don't simply use score order.
     *
     * The first day should generally be easier/local,
     * while major excursions should come later.
     */

    const intensityWeight = {
        easy: 1,
        medium: 2,
        high: 3
    };


    /*
     * Find local circuit if available.
     */
    const localCircuitIndex =
        selectedCircuits.findIndex(
            circuit => circuit.routeType === "local"
        );


    /*
     * Move local circuit to the beginning.
     */
    if (localCircuitIndex > 0) {

        const [localCircuit] =
            selectedCircuits.splice(localCircuitIndex, 1);

        selectedCircuits.unshift(localCircuit);

    }


    /*
     * Sort remaining circuits by travel intensity.
     *
     * This avoids immediately starting the trip
     * with the most demanding excursion.
     */
    const firstCircuit =
        selectedCircuits.length > 0
            ? selectedCircuits[0]
            : null;

    const remainingCircuits =
        selectedCircuits.slice(1);

    remainingCircuits.sort((a, b) => {

        return (
            intensityWeight[a.intensity] -
            intensityWeight[b.intensity]
        );

    });


    const orderedCircuits = firstCircuit
        ? [firstCircuit, ...remainingCircuits]
        : remainingCircuits;


    /*
     * ------------------------------------------------------------
     * PLACE CIRCUITS INTO DAYS
     * ------------------------------------------------------------
     */

    orderedCircuits.forEach((circuit, index) => {

        if (index >= numberOfDays) {
            return;
        }


        itinerary[index].title =
            circuit.title;


        circuit.activities.forEach(activity => {

            itinerary[index].activities.push({

                activity:
                    `Visit ${activity.name}`,

                location:
                    activity.name,

                area:
                    circuit.title,

                notes:
                    activity.notes,

                duration:
                    activity.duration,

                bestTime:
                    activity.bestTime

            });

        });

    });


    /*
     * ------------------------------------------------------------
     * FLEXIBLE / REST DAYS
     * ------------------------------------------------------------
     *
     * Longer trips should have breathing room.
     */

    for (
        let index = orderedCircuits.length;
        index < numberOfDays;
        index++
    ) {

        itinerary[index].title =
            "Flexible / Relaxed Day";


        itinerary[index].activities.push({

            activity:
                "Keep this day flexible",

            location:
                destination,

            area:
                "Flexible",

            notes:
                "Use this day for rest, local exploration, "
                + "weather changes, shopping, cafes or "
                + "revisiting a place you enjoyed.",

            duration:
                3,

            bestTime:
                "flexible"

        });

    }


    /*
     * ------------------------------------------------------------
     * DAY NOTES
     * ------------------------------------------------------------
     */

    itinerary.forEach(day => {

        const totalHours =
            day.activities.reduce(
                (total, activity) =>
                    total + activity.duration,
                0
            );


        day.notes =
            `Approximate planned activity time: ${totalHours} hours. `
            + "Travel time, meals and breaks are not included.";

    });


    /*
     * ------------------------------------------------------------
     * RETURN ITINERARY
     * ------------------------------------------------------------
     */

    return {
        itinerary
    };

};


module.exports = {
    generateItinerary
};