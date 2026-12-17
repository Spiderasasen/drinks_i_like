import Drink_model from "../model/drink_model";

//getting all the drinks
export const getAllDrinks = async (): Promise<Drink_model[]> => {
    const response = await fetch("/api/drinks");
    const data = await response.json();
    return data;
}

//getting a single drink
export const getDrinkById = async (id: number): Promise<Drink_model> => {
    const response = await fetch(`/api/drinks/${id}`);
    const data = await response.json();
    return data;
}

//adding a drink
export  const addDrink = async (drink: Drink_model): Promise<Drink_model> => {
    const response = fetch("/api/drinks", {
        method: 'POST',
        headers: {'Content-Type': "application/json"},
        body: JSON.stringify(drink)
    });
    const data = await response.json();
    return data;

}

//editing a drink
export const editDrink = async (drink: Drink_model): Promise<Drink_model> => {
    const response = fetch(`/api/drinks/${drink.id}`, {
        method: 'PUT',
        headers: {'Content-Type': "application/json"},
        body: JSON.stringify(drink)
    });
    const data = await response.json();
    return data;
}

//deleting a drink
export const deleteDrink = async (id: number): Promise<void> => {
    const response = await fetch(`/api/drinks/${id}`, {
        method: 'DELETE'
    });
}