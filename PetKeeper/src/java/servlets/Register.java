/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package servlets;

import database.tables.EditPetKeepersTable;
import javax.servlet.ServletException;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.io.IOException;
import mainClasses.JSON_Converter;
import mainClasses.PetOwner;
import database.tables.EditPetOwnersTable;
import java.sql.SQLException;
import java.util.logging.Level;
import java.util.logging.Logger;
import mainClasses.PetKeeper;

/**
 *
 * @author Argyris
 */
public class Register extends HttpServlet {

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
    public void doPost(HttpServletRequest request,
            HttpServletResponse response)
            throws ServletException, IOException {

        response.setContentType("text/html;charset=UTF-8");

        JSON_Converter jc = new JSON_Converter();
        String str = jc.getJSONFromAjax(request.getReader());

        EditPetOwnersTable owner = new EditPetOwnersTable();
        EditPetKeepersTable keeper = new EditPetKeepersTable();
        PetOwner petowner = owner.jsonToPetOwner(str);
        PetKeeper petkeeper = keeper.jsonToPetKeeper(str);
        String jsonStrOwner = owner.petOwnerToJSON(petowner);
        String jsonStrKeeper = keeper.petKeeperToJSON(petkeeper);

        PetOwner ownerUsername = null, ownerEmail = null;
        PetKeeper keeperUsername = null, keeperEmail = null;

        if (str.contains("petowner")) {
            try {
                ownerUsername = owner.PetOwnersUsernames(petowner.getUsername());
                keeperUsername = keeper.PetKeepersUsernames(petowner.getUsername());
                ownerEmail = owner.PetOwnersEmails(petowner.getEmail());
                keeperEmail = keeper.PetKeepersEmails(petowner.getEmail());
            } catch (SQLException ex) {
                Logger.getLogger(GetPetKeeper.class.getName()).log(Level.SEVERE, null, ex);
            } catch (ClassNotFoundException ex) {
                Logger.getLogger(GetPetKeeper.class.getName()).log(Level.SEVERE, null, ex);
            }
        } else {
            try {
                ownerUsername = owner.PetOwnersUsernames(petkeeper.getUsername());
                keeperUsername = keeper.PetKeepersUsernames(petkeeper.getUsername());
                ownerEmail = owner.PetOwnersEmails(petkeeper.getEmail());
                keeperEmail = keeper.PetKeepersEmails(petkeeper.getEmail());
            } catch (SQLException ex) {
                Logger.getLogger(GetPetKeeper.class.getName()).log(Level.SEVERE, null, ex);
            } catch (ClassNotFoundException ex) {
                Logger.getLogger(GetPetKeeper.class.getName()).log(Level.SEVERE, null, ex);
            }
        }

        if (ownerUsername == null && keeperUsername == null && ownerEmail == null && keeperEmail == null) {
            if (str.contains("petowner")) {
                try {
                    owner.addPetOwnerFromJSON(jsonStrOwner);
                } catch (ClassNotFoundException ex) {
                    Logger.getLogger(Register.class.getName()).log(Level.SEVERE, null, ex);
                }
            } else {
                try {
                    keeper.addPetKeeperFromJSON(jsonStrKeeper);
                } catch (ClassNotFoundException ex) {
                    Logger.getLogger(Register.class.getName()).log(Level.SEVERE, null, ex);
                }
            }
            response.setStatus(200);
        } else {
            response.setStatus(403);
        }

    }

}
