/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package servlets;

import database.tables.EditPetKeepersTable;
import java.io.IOException;
import java.sql.SQLException;
import java.util.logging.Level;
import java.util.logging.Logger;
import javax.servlet.ServletException;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import mainClasses.PetKeeper;

/**
 *
 * @author Argyris
 */
public class GetPetKeeper extends HttpServlet {

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {
        String keeperid = request.getParameter("keeperid");
        EditPetKeepersTable editkeeper = new EditPetKeepersTable();
        PetKeeper keeper = new PetKeeper();

        try {
            keeper = editkeeper.PetKeepersID(keeperid);
            String username = keeper.getUsername();
            response.setStatus(200);
            response.getWriter().write(username);
        } catch (SQLException | ClassNotFoundException ex) {
            Logger.getLogger(GetPetKeeper.class.getName()).log(Level.SEVERE, null, ex);
        }
    }
}
