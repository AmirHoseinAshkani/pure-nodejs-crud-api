import { ReadData, WriteData } from "../File-Helper";
import { Config } from "../Config/Config";
import { parseBody } from "../ParseBody";

export function GetItems(req, res) {
    const data = ReadData(Config.FilePath)
    res.end(JSON.stringify(data));
}


export async function CreateItem(req, res) {
    try {
        const newItem = await parseBody(req);
        newItem.id = Date.now();

        const data = await ReadData(Config.FilePath)
        data.push(newItem)

        WriteData(Config.FilePath, data);
        res.end(JSON.stringify({ Message: "item Added", item: newItem }))
    } catch (error) {
        res.statusCode = 400;
        res.end(JSON.stringify({ error: 'Invalid json' }))
    }
}

export async function UpdateItem(req, res, id) {
    try {
        const UpdateData = await parseBody(req);
        const data = ReadData(Config.FilePath);

        const Index = data.findIndex(i => i.id === id)

        if (Index === -1) {
            res.statusCode = 404;
            res.end(JSON.stringify({ error: 'Item Not Found' }))
        }

        data[Index] = { ...data[Index], ...UpdateData, id };
        WriteData(Config.FilePath, data);

        res.end(JSON.stringify({ message: 'item updated', item: data[Index] }));

    } catch (error) {

        res.statusCode = 400;
        res.end(JSON.stringify({ error: 'invalid json' }));
    }
}

export function DeleteItem(req, res, id) {
    try {
        const data = ReadData(Config.FilePath);
        const Index = data.findIndex(i => i.id === id);

        if (Index === -1) {
            res.statusCode = 404;
            res.end(JSON.stringify({ error: 'Item Not Found' }))
        }

        data.splice(Index, 1);
        WriteData(Config.FilePath, data);
        res.end(JSON.stringify({ error: 'Item Deleted' }))

    } catch (error) {

        res.statusCode = 400;
        res.end(JSON.stringify({ error: 'invalid json' }));
    }
}