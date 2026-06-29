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
import java.util.ArrayList;
import java.util.logging.Level;
import java.util.logging.Logger;
import javax.servlet.ServletException;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.servlet.http.HttpSession;
import mainClasses.PetKeeper;
import mainClasses.PetOwner;

/**
 *
 * @author Argyris
 */
public class ShowAvailableKeepers extends HttpServlet {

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
    public void doGet(HttpServletRequest request,
            HttpServletResponse response)
            throws ServletException, IOException {
        EditPetOwnersTable owner = new EditPetOwnersTable();
        HttpSession session = request.getSession();

        EditPetKeepersTable keeper = new EditPetKeepersTable();
        ArrayList<PetKeeper> keepers = new ArrayList<>();

        try {
            PetOwner petowner = owner.PetOwnersUsernames((String) session.getAttribute("login"));
            keepers = keeper.getKeepers("all");

            if (petowner == null) {
                response.setStatus(403);
            } else {
                response.setStatus(200);
                String str2 = keeper.petKeepersToJSON(keepers);

                response.getWriter().write(str2);
            }
        } catch (SQLException | ClassNotFoundException ex) {
            Logger.getLogger(Login.class.getName()).log(Level.SEVERE, null, ex);
        }
    }

}
