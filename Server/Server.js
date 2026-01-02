import http from 'http'
import { Config } from '../Config/Config';
import ItemsRouter from "../Routes/ItemsRouter";

const Server = http.createServer((req, res) => {
    res.setHeader('Content-Type', 'application/json')
    ItemsRouter(req, res)
})

Server.listen(Config.Port, Config.Host, () => {
    console.log(`Server running at http://${Config.Host}:${Config.Port}`);
});