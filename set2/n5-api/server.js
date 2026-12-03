/*
Full Name: Jessie B. Maralit
Section: IV-BSIT A
Activity: N5 - REST-style API
Date: December 3, 2026
*/

const http = require("http");

// Keep the example data in memory; it resets when the server restarts.
let students = [
    { id: 1, name: "Jessie", section: "IV-BSIT A" },
    { id: 2, name: "Alex", section: "IV-BSIT A" },
    { id: 3, name: "Sam", section: "IV-BSIT B" }
];
let nextId = 4;

function sendJson(response, statusCode, data) {
    response.writeHead(statusCode, { "Content-Type": "application/json; charset=utf-8" });
    response.end(JSON.stringify(data));
}

// Read JSON from POST and PUT requests.
function readJsonBody(request) {
    return new Promise((resolve, reject) => {
        let body = "";
        request.on("data", (chunk) => {
            body += chunk;
            if (body.length > 10000) {
                reject(new Error("Request body is too large"));
                request.destroy();
            }
        });
        request.on("end", () => {
            try {
                resolve(JSON.parse(body));
            } catch {
                reject(new Error("Invalid JSON body"));
            }
        });
        request.on("error", reject);
    });
}

const server = http.createServer(async (request, response) => {
    const url = new URL(request.url, "http://localhost:8001");
    const parts = url.pathname.split("/").filter(Boolean);
    const isCollection = parts.length === 2 && parts[0] === "api" && parts[1] === "students";
    const isItem = parts.length === 3 && parts[0] === "api" && parts[1] === "students";
    const id = isItem ? Number(parts[2]) : null;
    const studentIndex = Number.isInteger(id) ? students.findIndex((item) => item.id === id) : -1;

    // GET all students.
    if (request.method === "GET" && isCollection) {
        return sendJson(response, 200, students);
    }

    // GET one student by ID.
    if (request.method === "GET" && isItem) {
        if (studentIndex === -1) return sendJson(response, 404, { message: "Student not found" });
        return sendJson(response, 200, students[studentIndex]);
    }

    // POST and PUT accept a JSON object with nonempty name and section.
    if ((request.method === "POST" && isCollection) || (request.method === "PUT" && isItem)) {
        if (request.method === "PUT" && studentIndex === -1) {
            return sendJson(response, 404, { message: "Student not found" });
        }
        try {
            const data = await readJsonBody(request);
            if (!data || typeof data !== "object" || Array.isArray(data) ||
                typeof data.name !== "string" || !data.name.trim() ||
                typeof data.section !== "string" || !data.section.trim()) {
                return sendJson(response, 400, { message: "Name and section are required" });
            }
            if (request.method === "POST") {
                const student = { id: nextId++, name: data.name.trim(), section: data.section.trim() };
                students.push(student);
                return sendJson(response, 201, student);
            }
            const updatedStudent = { id, name: data.name.trim(), section: data.section.trim() };
            students[studentIndex] = updatedStudent;
            return sendJson(response, 200, updatedStudent);
        } catch (error) {
            if (!response.writableEnded) {
                return sendJson(response, 400, { message: error.message });
            }
            return;
        }
    }

    // DELETE an existing student.
    if (request.method === "DELETE" && isItem) {
        if (studentIndex === -1) return sendJson(response, 404, { message: "Student not found" });
        const removedStudent = students.splice(studentIndex, 1)[0];
        return sendJson(response, 200, { message: "Student deleted", student: removedStudent });
    }

    return sendJson(response, 404, { message: "Endpoint not found" });
});

server.listen(8001, () => {
    console.log("N5 API running at http://localhost:8001/api/students");
    console.log("Prepared by Jessie B. Maralit | IV-BSIT A");
});
