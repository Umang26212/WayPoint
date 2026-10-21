const destinationData = {

    /*
     * ============================================================
     * MANALI
     * ============================================================
     */

    manali: {

        circuits: [

            /*
             * ----------------------------------------------------
             * 1. MANALI LOCAL
             * ----------------------------------------------------
             */
            {
                id: "manali-local",

                title: "Manali Local & Heritage",

                budgetLevel: "low",

                bestFor: [
                    "culture",
                    "sightseeing",
                    "relaxation"
                ],

                tripLength: {
                    min: 1,
                    max: 5
                },

                intensity: "easy",

                routeType: "local",

                /*
                 * New route information
                 */
                baseArea: "Manali",

                direction: "local",

                routeGroup: "manali-town",

                travelIntensity: "low",

                activities: [

                    {
                        name: "Hadimba Devi Temple",
                        type: "culture",
                        duration: 1.5,
                        bestTime: "morning",
                        notes:
                            "Explore the historic temple and surrounding deodar forest."
                    },

                    {
                        name: "Manu Temple & Old Manali",
                        type: "culture",
                        duration: 2,
                        bestTime: "afternoon",
                        notes:
                            "Walk through Old Manali and explore its local atmosphere."
                    },

                    {
                        name: "Mall Road",
                        type: "shopping",
                        duration: 2,
                        bestTime: "evening",
                        notes:
                            "Spend the evening exploring shops, cafes and local food."
                    }

                ]
            },


            /*
             * ----------------------------------------------------
             * 2. SOLANG - ATAL TUNNEL - SISSU
             * ----------------------------------------------------
             */
            {
                id: "solang-atal-sissu",

                title: "Solang Valley & Sissu Excursion",

                budgetLevel: "high",

                bestFor: [
                    "adventure",
                    "nature",
                    "sightseeing"
                ],

                tripLength: {
                    min: 1,
                    max: 3
                },

                intensity: "high",

                routeType: "major-excursion",

                /*
                 * New route information
                 */
                baseArea: "North Manali",

                direction: "north",

                routeGroup: "solang-atal-sissu",

                travelIntensity: "high",

                activities: [

                    {
                        name: "Solang Valley",
                        type: "adventure",
                        duration: 3,
                        bestTime: "morning",
                        notes:
                            "Spend the morning enjoying mountain scenery and seasonal adventure activities."
                    },

                    {
                        name: "Atal Tunnel",
                        type: "sightseeing",
                        duration: 1,
                        bestTime: "afternoon",
                        notes:
                            "Continue north through the Atal Tunnel as part of the excursion."
                    },

                    {
                        name: "Sissu",
                        type: "nature",
                        duration: 2,
                        bestTime: "afternoon",
                        notes:
                            "Explore the scenic village and surrounding Lahaul landscape."
                    }

                ]
            },


            /*
             * ----------------------------------------------------
             * 3. VASHISHT - KOTHI - GULABA / ROHTANG
             * ----------------------------------------------------
             */
            {
                id: "vashisht-kothi",

                title: "Vashisht & Rohtang Route",

                budgetLevel: "medium",

                bestFor: [
                    "nature",
                    "culture",
                    "sightseeing"
                ],

                tripLength: {
                    min: 2,
                    max: 4
                },

                intensity: "high",

                routeType: "upper-manali",

                /*
                 * New route information
                 */
                baseArea: "Upper Manali",

                direction: "north",

                routeGroup: "upper-manali",

                travelIntensity: "high",

                activities: [

                    {
                        name: "Vashisht Temple & Hot Springs",
                        type: "culture",
                        duration: 1.5,
                        bestTime: "morning",
                        notes:
                            "Visit the temple and explore the famous hot-water springs."
                    },

                    {
                        name: "Kothi",
                        type: "nature",
                        duration: 1.5,
                        bestTime: "late-morning",
                        notes:
                            "Enjoy mountain scenery along the upper Manali route."
                    },

                    {
                        name: "Gulaba / Rohtang Route",
                        type: "nature",
                        duration: 3,
                        bestTime: "afternoon",
                        notes:
                            "Continue towards the higher mountain areas subject to road, weather and permit conditions."
                    }

                ]
            },


            /*
             * ----------------------------------------------------
             * 4. NAGGAR
             * ----------------------------------------------------
             */
            {
                id: "naggar",

                title: "Naggar Heritage & Art",

                budgetLevel: "medium",

                bestFor: [
                    "culture",
                    "history",
                    "sightseeing"
                ],

                tripLength: {
                    min: 2,
                    max: 5
                },

                intensity: "medium",

                routeType: "heritage-excursion",

                /*
                 * New route information
                 */
                baseArea: "Naggar",

                direction: "south",

                routeGroup: "naggar",

                travelIntensity: "medium",

                activities: [

                    {
                        name: "Naggar",
                        type: "culture",
                        duration: 1.5,
                        bestTime: "morning",
                        notes:
                            "Explore the historic settlement overlooking the Beas valley."
                    },

                    {
                        name: "Naggar Castle",
                        type: "history",
                        duration: 1.5,
                        bestTime: "late-morning",
                        notes:
                            "Explore the historic castle and traditional Himalayan architecture."
                    },

                    {
                        name: "Nicholas Roerich Art Gallery",
                        type: "culture",
                        duration: 2,
                        bestTime: "afternoon",
                        notes:
                            "Visit the gallery and explore the artistic heritage of the Naggar area."
                    }

                ]
            }

        ]

    },


    /*
     * ============================================================
     * GOA
     * ============================================================
     */

    goa: {

        places: [

            {
                name: "Baga Beach",
                type: "nature",
                notes:
                    "Enjoy the beach and nearby restaurants."
            },

            {
                name: "Calangute Beach",
                type: "nature",
                notes:
                    "Popular beach for a relaxed daytime visit."
            },

            {
                name: "Fort Aguada",
                type: "culture",
                notes:
                    "Explore the historic fort and coastal views."
            },

            {
                name: "Basilica of Bom Jesus",
                type: "culture",
                notes:
                    "Visit this historic landmark and learn about its heritage."
            },

            {
                name: "Panaji",
                type: "sightseeing",
                notes:
                    "Explore the city streets and Portuguese-influenced architecture."
            },

            {
                name: "Fontainhas",
                type: "culture",
                notes:
                    "Walk through the colorful heritage neighborhood."
            },

            {
                name: "Anjuna Flea Market",
                type: "shopping",
                notes:
                    "Explore local products, clothing and souvenirs."
            },

            {
                name: "Candolim Beach",
                type: "nature",
                notes:
                    "A quieter option for relaxing by the sea."
            }

        ]

    },


    /*
     * ============================================================
     * JAIPUR
     * ============================================================
     */

    jaipur: {

        places: [

            {
                name: "Amber Fort",
                type: "culture",
                notes:
                    "Explore the fort complex and its historic architecture."
            },

            {
                name: "Hawa Mahal",
                type: "culture",
                notes:
                    "Visit early for a comfortable sightseeing experience."
            },

            {
                name: "City Palace",
                type: "culture",
                notes:
                    "Explore the royal residences and museum collections."
            },

            {
                name: "Jantar Mantar",
                type: "culture",
                notes:
                    "Explore the historic astronomical instruments."
            },

            {
                name: "Jal Mahal",
                type: "sightseeing",
                notes:
                    "Enjoy the view of the palace from the lakeside."
            },

            {
                name: "Nahargarh Fort",
                type: "nature",
                notes:
                    "Known for panoramic views over Jaipur."
            },

            {
                name: "Johari Bazaar",
                type: "shopping",
                notes:
                    "Explore traditional jewellery and local markets."
            },

            {
                name: "Albert Hall Museum",
                type: "culture",
                notes:
                    "Explore the museum's historic collections."
            }

        ]

    },


    /*
     * ============================================================
     * DELHI
     * ============================================================
     */

    delhi: {

        places: [

            {
                name: "India Gate",
                type: "sightseeing",
                notes:
                    "A good evening stop, especially around sunset."
            },

            {
                name: "Red Fort",
                type: "culture",
                notes:
                    "Explore one of Delhi's major historic landmarks."
            },

            {
                name: "Qutub Minar",
                type: "culture",
                notes:
                    "Allow enough time to explore the surrounding complex."
            },

            {
                name: "Humayun's Tomb",
                type: "culture",
                notes:
                    "Explore the gardens and Mughal architecture."
            },

            {
                name: "Lotus Temple",
                type: "culture",
                notes:
                    "Keep the visit peaceful and allow time for the surroundings."
            },

            {
                name: "Connaught Place",
                type: "shopping",
                notes:
                    "Good area for cafes, shopping and evening exploration."
            },

            {
                name: "Lodhi Garden",
                type: "nature",
                notes:
                    "A relaxing place for a morning walk."
            },

            {
                name: "Chandni Chowk",
                type: "food",
                notes:
                    "Explore traditional food and busy market streets."
            }

        ]

    },


    /*
     * ============================================================
     * MUMBAI
     * ============================================================
     */

    mumbai: {

        places: [

            {
                name: "Gateway of India",
                type: "sightseeing",
                notes:
                    "Visit in the morning or evening for a pleasant experience."
            },

            {
                name: "Marine Drive",
                type: "nature",
                notes:
                    "Ideal for an evening walk along the coastline."
            },

            {
                name: "Colaba Causeway",
                type: "shopping",
                notes:
                    "Explore street shopping and local cafes."
            },

            {
                name: "Chhatrapati Shivaji Maharaj Terminus",
                type: "culture",
                notes:
                    "Admire the historic architecture."
            },

            {
                name: "Elephanta Caves",
                type: "culture",
                notes:
                    "Plan enough time for the ferry journey and cave complex."
            },

            {
                name: "Bandra Bandstand",
                type: "nature",
                notes:
                    "Relax by the sea and explore the nearby area."
            },

            {
                name: "Juhu Beach",
                type: "food",
                notes:
                    "Try local snacks and enjoy the beach atmosphere."
            },

            {
                name: "Sanjay Gandhi National Park",
                type: "nature",
                notes:
                    "A good option for nature and outdoor exploration."
            }

        ]

    }

};

module.exports = destinationData;