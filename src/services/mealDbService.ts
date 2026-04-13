import axios from "axios";
import {MealInterface} from "../interfaces/MealInterface";
import {SearchByTextOrLetterInterface} from "../interfaces/SearchByTextOrLetterInterface";
import {SingleProductSearchInterface} from "../interfaces/SingleProductSearchInterface";
import {GetCategortyInterface} from "../interfaces/GetCategortyInterface";
import {CategoryInterface} from "../interfaces/CategoryInterface";
import {BuildUrlInterface} from "../interfaces/BuildUrlInterface";
import {CategoryItemInterface} from "../interfaces/CategoryItemInterface";
import {CategoryResponse} from "../interfaces/CategoryResponse";
import {IngridientResposnse} from "../interfaces/IngridientResposnse";
import {AreaResponse} from "../interfaces/AreaResponse";

const API_URL = 'https://www.themealdb.com/api/json/v1/1/'

export function buildApiUrl(endpoint: string, data: BuildUrlInterface): string {
    return API_URL + endpoint + '?' + data.data.param + "=" + data.data.value;
}

async function callApi<T>(endpoint: string, data: BuildUrlInterface): Promise<T> {
    const url = buildApiUrl(endpoint, data);
    const response = await axios.get<T>(url);
    return response.data;
}


export async function getCategories(): Promise<CategoryResponse> {
    const response = await axios.get<CategoryResponse>(`${API_URL}list.php?c=list`)
    return response.data
}

export async function getIngredients(): Promise<IngridientResposnse> {
    const response = await axios.get<IngridientResposnse>(`${API_URL}list.php?i=list`)
    return response.data
}

export async function getArea(): Promise<AreaResponse> {
    const response = await axios.get<AreaResponse>(`${API_URL}list.php?a=list`)
    return response.data
}