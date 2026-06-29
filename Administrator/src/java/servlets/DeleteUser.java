/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package servlets;

import database.tables.EditPetKeepersTable;
import database.tables.EditPetOwnersTable;
import java.io.IOException;
import java.sql.SQLException;
import java.util.logging.Level;
import java.util.logging.Logger;
import javax.servlet.ServletException;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import mainClasses.PetOwner;

/**
 *
 * @author Argyris
 */
public class DeleteUser extends HttpServlet {

    @Override
    protected void doDelete(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {
        String id = request.getParameter("id");
        String username = request.getParameter("username");

        EditPetOwnersTable editowner = new EditPetOwnersTable();
        EditPetKeepersTable editkeeper = new EditPetKeepersTable();

        try {
            PetOwner owner = editowner.PetOwnersUsernames(username);

            if (owner != null) {
                editowner.DeleteOwner(id);
            } else {
                editkeeper.DeleteKeeper(id);
            }

            response.setStatus(200);
        } catch (SQLException | ClassNotFoundException ex) {
            Logger.getLogger(DeleteUser.class.getName()).log(Level.SEVERE, null, ex);
        }
    }


}
