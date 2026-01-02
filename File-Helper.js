import fs from "fs";

export function ReadData(FilePath) {
    if (!fs.existsSync(FilePath)) return [];
    const Content = fs.readFileSync(FilePath, 'utf8');
    return Content ? JSON.parse(Content) : [];
}

export function WriteData(FilePath, data) {
    fs.writeFileSync(FilePath, JSON.stringify(data, null, 2), 'utf8')
}