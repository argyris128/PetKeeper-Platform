/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package servlets;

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
public class GetPetOwner extends HttpServlet {

    /**
     * Processes requests for both HTTP <code>GET</code> and <code>POST</code>
     * methods.
     *
     * @param request servlet request
     * @param response servlet response
     * @throws ServletException if a servlet-specific error occurs
     * @throws IOException if an I/O error occurs
     */
    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        String ownerid = request.getParameter("ownerid");
        EditPetOwnersTable editowner = new EditPetOwnersTable();
        PetOwner owner = new PetOwner();

        try {
            owner = editowner.PetOwnersID(ownerid);
            String username = owner.getUsername();
            response.setStatus(200);
            response.getWriter().write(username);
        } catch (SQLException | ClassNotFoundException ex) {
            Logger.getLogger(GetPetOwner.class.getName()).log(Level.SEVERE, null, ex);
        }
    }
    
}
