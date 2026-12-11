//  In this code,we write all the relevant API code and suitable tests for it
//  In the server file,we attach the app object to a suitable port.This facilitates production using diff ports

import app from "./app";

const port = process.env.PORT || 3000;

app.listen(port, () => {})