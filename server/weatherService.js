import { readFile, writeFile } from "node:fs/promises";
import capitals from "./data/capitals.js";
import { FastForward } from "lucide-react";

const CHUNK_SIZE = 100;
const REFRESH_MS = 60 * 60 * 1000; 
const CACHE_FILE = new URL("./cache.json", import.meta.url);

let snapshot = { updatedAt: null, cities: [] };
let refreshing = false;

async function fetchChunk(cities) {
    const params = new URLSearchParams({
        latitude: cities.map(c => c.lat).join(","),
        longitude: cities.map(c => c.lon).join(","),
        current: "temperature_2m",
        timezone: "auto",
    });

    const response = await fetch(`https://api.open-meteo.com/v1/forecast?${params}`);
    if(!response.ok) throw new Error(`Open-Meteo responded ${response.status}`);

    const data = await response.json();
    // One location -> object, several locations -> array
    const results = Array.isArray(data) ? data : [data];
    return results.map(r => r?.current?.temperature_2m ?? null);
}

export async function refresh() {
    if(refreshing) return; // never run two refreshes at once
    refreshing = true;

    try{
        const cities = [];
        for(let i = 0; i < capitals.length; i += CHUNK_SIZE) {
            const chunk = capitals.slice(i, i + CHUNK_SIZE);
            const temps = await fetchChunk(chunk);
            chunk.forEach((city, j) => cities.push({...city, temperature: temps[j] }));
        }

        snapshot = { updatedAt: new Date().toISOString(), cities};
        await writeFile(CACHE_FILE, JSON.stringify(snapshot));
        console.log(`[weather] refreshed ${cities.length} cities at ${snapshot.updatedAt}`);
    } catch(err){
        console.error("[weather] refresh failed:", err.message);
    } finally{
        refreshing = false;
    }
}

async function loadFromDisk() {
    try{
        snapshot = JSON.parse(await readFile(CACHE_FILE, "utf8"));
    } catch {
        // No cache file yet: first run 
    }
}

export async function startWeatherService() {
    await loadFromDisk();

    const age = snapshot.updatedAt
        ? Date.now() - new Date(snapshot.updatedAt).getTime()
        : Infinity;
    
    const listChanged = snapshot.cities.length !== capitals.length;

    if(age >= REFRESH_MS || listChanged) refresh();
    setInterval(refresh, REFRESH_MS);
}

export const getSnapshot = () => snapshot;