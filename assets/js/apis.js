// Today in Space
export async function getTodayInSpace() {

    try {

        const data = await fetchData(`https://api.nasa.gov/planetary/apod?api_key=Fl3aqa5CiJftTmt6ZhG15AGZuxQZCcuvBaTLgeyd`)
        return data

    } catch (error) {
        console.log(error);
    }
}

// get specific day in space 
export async function getSpecificdayInSpace(date) {

    try {

        const data = await fetchData(`https://api.nasa.gov/planetary/apod?api_key=Fl3aqa5CiJftTmt6ZhG15AGZuxQZCcuvBaTLgeyd&&date=${date}`)
        return data

    } catch (error) {
        console.log(error);
    }
}

// Get Launches
export async function getLaunches() {
    try {

        const data = await fetchData(`https://ll.thespacedevs.com/2.3.0/launches/upcoming/`)

        return data.results

    } catch (error) {
        console.log(error);
    }
}

// Get Planets
export async function getPlanets() {
    try {
        const data = await fetchData(`https://solar-system-opendata-proxy.vercel.app/api/planets`)
        return data.bodies
    } catch (error) {
        console.log(error);
    }
}

async function fetchData(url) {
    const res = await fetch(url)
    const data = await res.json()
    if (!res.ok) {
        throw new Error('Sorry, try again')
        return
    }
    return data
}

