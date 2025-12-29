#note taking backend

frontend- to be done later

backend-(nestjs)
Database- (SqlLite)


flow-->


          app module
           |         \
           |          \
           |           \
           |            --------------auth module---auth controller
           |                                           |
           |                                           |______ auth service   
           |
    ----app controller
    |        |
    DTO      |
    |        |
    |        |
    app service(business logic)


apis:
auth - reegister user POST/api/reegister
Login user - POST/api/login

Notes:
1-create note POST/api/notes
2-get all notes GET/api/notes
3-get single notes GET/api/notes{id}
4-update note PATCH/api/notes{id}
5-delete note DELETE/api/notes{id}


DTO - Data Transfer object - to transfer data between two components



