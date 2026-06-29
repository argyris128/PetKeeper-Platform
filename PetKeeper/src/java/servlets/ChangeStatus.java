/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package servlets;

import database.tables.EditBookingsTable;
import java.io.IOException;
import static java.lang.Integer.parseInt;
import java.sql.SQLException;
import java.util.logging.Level;
import java.util.logging.Logger;
import javax.servlet.ServletException;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

/**
 *
 * @author Argyris
 */
public class ChangeStatus extends HttpServlet {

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
    protected void doPost(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {
        String str1 = request.getParameter("ownerid");
        String str2 = request.getParameter("keeperid");
        String status = request.getParameter("status");

        EditBookingsTable editbook = new EditBookingsTable();
        int ownerid = parseInt(str1);
        int keeperid = parseInt(str2);

        if (status.equals("accepted")) {
            try {
                editbook.updateBookingAccepted(ownerid, keeperid);
                response.setStatus(200);
            } catch (SQLException | ClassNotFoundException ex) {
                Logger.getLogger(ChangeStatus.class.getName()).log(Level.SEVERE, null, ex);
            }
        } else {
            try {
                editbook.updateBookingRejected(ownerid, keeperid);
                response.setStatus(200);
            } catch (SQLException | ClassNotFoundException ex) {
                Logger.getLogger(ChangeStatus.class.getName()).log(Level.SEVERE, null, ex);
            }
        }
    }


}
