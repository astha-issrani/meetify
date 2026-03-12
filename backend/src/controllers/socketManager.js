import { Server } from "socket.io"

let connections = {}
let messages = {}
let timeOnline = {}

export const connectToSocket = (server) => {//function to connect socket to server
    const io = new Server(server, {
        cors: {
            origin: "*",
            methods: ["GET", "POST"],
            allowedHeaders: ["*"],
            credentials: true
        }
    });

    io.on("connection", (socket) => {

        console.log("SOMETHING CONNECTED")      

        socket.on("join-call", (path) => {//means smthng has joined a particular room

            if (connections[path] === undefined) {     //if no one is in that room
                connections[path] = []//array of socket ids
            }
            connections[path].push(socket.id)//pushing socket id to that room

            timeOnline[socket.id] = new Date();//storing time when user joined

            // connections[path].forEach(elem => {
            //     io.to(elem)
            // })

            for (let a = 0; a < connections[path].length; a++) {
                io.to(connections[path][a]).emit("user-joined", socket.id, connections[path])
            }//emitting to all users in that room that a new user has joined and sending the socket id of the new user and all other users in that room

            if (messages[path] !== undefined) {//if there are previous messages in that room
                for (let a = 0; a < messages[path].length; ++a) {//sending all previous messages to the new user
                    io.to(socket.id).emit("chat-message", messages[path][a]['data'], 
                        messages[path][a]['sender'], messages[path][a]['socket-id-sender'])//emitting only to the new user
                }
            }

        })

        socket.on("signal", (toId, message) => {
            io.to(toId).emit("signal", socket.id, message);
          })//(actually a server)Listens for a custom event called "signal"
// This event is emitted by a client
// The client sends:
// toId → the socket ID of the receiver
// message → the actual data (offer, answer, ICE candidate, text, etc.)

        socket.on("chat-message", (data, sender) => {//when a message is received

            const [matchingRoom, found] = Object.entries(connections)
                .reduce(([room, isFound], [roomKey, roomValue]) => {


                    if (!isFound && roomValue.includes(socket.id)) {
                        return [roomKey, true];
                    }

                    return [room, isFound];

                }, ['', false]);

            if (found === true) {
                if (messages[matchingRoom] === undefined) {
                    messages[matchingRoom] = []
                }

                messages[matchingRoom].push({ 'sender': sender, "data": data, "socket-id-sender": socket.id })
                console.log("message", matchingRoom, ":", sender, data)

                connections[matchingRoom].forEach((elem) => {
                    io.to(elem).emit("chat-message", data, sender, socket.id)
                })
            }

        })

        socket.on("disconnect", () => {
            var diffTime = Math.abs(timeOnline[socket.id] - new Date())

            var key;//finding the room that the user who disconnected was in

            for (const [k, v ] of JSON.parse(JSON.stringify(Object.entries(connections)))) {
    //persons in a roomis v
                for (let a = 0; a < v.length; ++a) {
                    if (v[a] === socket.id) {
                        key = k

                        for (let a = 0; a < connections[key].length; ++a) {
                            io.to(connections[key][a]).emit('user-left', socket.id)
                        }

                        var index = connections[key].indexOf(socket.id)

                        connections[key].splice(index, 1)


                        if (connections[key].length === 0) {
                            delete connections[key]
                        }
                    }
                }

            }


        })


    })


    return io;
}