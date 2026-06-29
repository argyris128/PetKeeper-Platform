/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package servlets;

import database.tables.EditBookingsTable;
import java.io.IOException;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.logging.Level;
import java.util.logging.Logger;
import javax.servlet.ServletException;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import mainClasses.Booking;

/**
 *
 * @author Argyris
 */
public class ShowBookings extends HttpServlet {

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

        response.setContentType("text/html;charset=UTF-8");

        EditBookingsTable editbook = new EditBookingsTable();
        ArrayList<Booking> bookings = new ArrayList<>();

        try {
            bookings = editbook.getBookings();
            String json = editbook.bookingsToJSON(bookings);

            response.getWriter().write(json);
            response.setStatus(200);
        } catch (ClassNotFoundException | SQLException ex) {
            Logger.getLogger(ShowBookings.class.getName()).log(Level.SEVERE, null, ex);
        }

    }

}
