import { GetItems, CreateItem, UpdateItem, DeleteItem } from "../Controllers/ItemsController";

export default function ItemsRouter(req, res) {
    if (req.method === "GET" && req.url === "/items") {
        return GetItems(req, res)
    }

    if (req.method === "POST" && req.url === "/items") {
        CreateItem(req, res)
    }

    if (req.method === "PUT" && req.url.startsWith("/items/")) {
        const id = Number(req.url.split('/')[2]);
        UpdateItem(req, res, id)
    }

    if (req.method === "DELETE" && req.url.startsWith("/items/")) {
        const id = Number(req.url.split('/')[2]);
        DeleteItem(req, res, id)
    }
}