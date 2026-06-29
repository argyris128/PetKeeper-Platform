/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package servlets;

import database.tables.EditBookingsTable;
import javax.servlet.ServletException;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.io.IOException;
import mainClasses.JSON_Converter;
import java.util.logging.Level;
import java.util.logging.Logger;
import mainClasses.Booking;

/**
 *
 * @author Argyris
 */
public class RequestBook extends HttpServlet {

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

        EditBookingsTable editbook = new EditBookingsTable();
        Booking book = editbook.jsonToBooking(str);
        String jsonStrBook = editbook.bookingToJSON(book);

        try {
            editbook.addBookingFromJSON(jsonStrBook);
            response.setStatus(200);
        } catch (ClassNotFoundException ex) {
            Logger.getLogger(RequestBook.class.getName()).log(Level.SEVERE, null, ex);
        }


    }

}
