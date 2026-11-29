/*
   Licensed to the Apache Software Foundation (ASF) under one or more
   contributor license agreements.  See the NOTICE file distributed with
   this work for additional information regarding copyright ownership.
   The ASF licenses this file to You under the Apache License, Version 2.0
   (the "License"); you may not use this file except in compliance with
   the License.  You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
var showControllersOnly = false;
var seriesFilter = "";
var filtersOnlySampleSeries = true;

/*
 * Add header in statistics table to group metrics by category
 * format
 *
 */
function summaryTableHeader(header) {
    var newRow = header.insertRow(-1);
    newRow.className = "tablesorter-no-sort";
    var cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 1;
    cell.innerHTML = "Requests";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 3;
    cell.innerHTML = "Executions";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 7;
    cell.innerHTML = "Response Times (ms)";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 1;
    cell.innerHTML = "Throughput";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 2;
    cell.innerHTML = "Network (KB/sec)";
    newRow.appendChild(cell);
}

/*
 * Populates the table identified by id parameter with the specified data and
 * format
 *
 */
function createTable(table, info, formatter, defaultSorts, seriesIndex, headerCreator) {
    var tableRef = table[0];

    // Create header and populate it with data.titles array
    var header = tableRef.createTHead();

    // Call callback is available
    if(headerCreator) {
        headerCreator(header);
    }

    var newRow = header.insertRow(-1);
    for (var index = 0; index < info.titles.length; index++) {
        var cell = document.createElement('th');
        cell.innerHTML = info.titles[index];
        newRow.appendChild(cell);
    }

    var tBody;

    // Create overall body if defined
    if(info.overall){
        tBody = document.createElement('tbody');
        tBody.className = "tablesorter-no-sort";
        tableRef.appendChild(tBody);
        var newRow = tBody.insertRow(-1);
        var data = info.overall.data;
        for(var index=0;index < data.length; index++){
            var cell = newRow.insertCell(-1);
            cell.innerHTML = formatter ? formatter(index, data[index]): data[index];
        }
    }

    // Create regular body
    tBody = document.createElement('tbody');
    tableRef.appendChild(tBody);

    var regexp;
    if(seriesFilter) {
        regexp = new RegExp(seriesFilter, 'i');
    }
    // Populate body with data.items array
    for(var index=0; index < info.items.length; index++){
        var item = info.items[index];
        if((!regexp || filtersOnlySampleSeries && !info.supportsControllersDiscrimination || regexp.test(item.data[seriesIndex]))
                &&
                (!showControllersOnly || !info.supportsControllersDiscrimination || item.isController)){
            if(item.data.length > 0) {
                var newRow = tBody.insertRow(-1);
                for(var col=0; col < item.data.length; col++){
                    var cell = newRow.insertCell(-1);
                    cell.innerHTML = formatter ? formatter(col, item.data[col]) : item.data[col];
                }
            }
        }
    }

    // Add support of columns sort
    table.tablesorter({sortList : defaultSorts});
}

$(document).ready(function() {

    // Customize table sorter default options
    $.extend( $.tablesorter.defaults, {
        theme: 'blue',
        cssInfoBlock: "tablesorter-no-sort",
        widthFixed: true,
        widgets: ['zebra']
    });

    var data = {"OkPercent": 100.0, "KoPercent": 0.0};
    var dataset = [
        {
            "label" : "FAIL",
            "data" : data.KoPercent,
            "color" : "#FF6347"
        },
        {
            "label" : "PASS",
            "data" : data.OkPercent,
            "color" : "#9ACD32"
        }];
    $.plot($("#flot-requests-summary"), dataset, {
        series : {
            pie : {
                show : true,
                radius : 1,
                label : {
                    show : true,
                    radius : 3 / 4,
                    formatter : function(label, series) {
                        return '<div style="font-size:8pt;text-align:center;padding:2px;color:white;">'
                            + label
                            + '<br/>'
                            + Math.round10(series.percent, -2)
                            + '%</div>';
                    },
                    background : {
                        opacity : 0.5,
                        color : '#000'
                    }
                }
            }
        },
        legend : {
            show : true
        }
    });

    // Creates APDEX table
    createTable($("#apdexTable"), {"supportsControllersDiscrimination": true, "overall": {"data": [0.9642857142857143, 500, 1500, "Total"], "isController": false}, "titles": ["Apdex", "T (Toleration threshold)", "F (Frustration threshold)", "Label"], "items": [{"data": [1.0, 500, 1500, "Detail siswa dan ringkasan tagihan"], "isController": false}, {"data": [1.0, 500, 1500, "Cari siswa"], "isController": false}, {"data": [1.0, 500, 1500, "Ubah pembayaran"], "isController": false}, {"data": [1.0, 500, 1500, "Hapus golongan SPP tahunan uji"], "isController": false}, {"data": [1.0, 500, 1500, "Daftar pembayaran"], "isController": false}, {"data": [1.0, 500, 1500, "Hapus pembayaran uji"], "isController": false}, {"data": [0.5, 500, 1500, "Ubah data siswa"], "isController": false}, {"data": [1.0, 500, 1500, "Buat golongan SPP bulanan"], "isController": false}, {"data": [1.0, 500, 1500, "Catat pembayaran bulanan"], "isController": false}, {"data": [1.0, 500, 1500, "Logout"], "isController": false}, {"data": [1.0, 500, 1500, "Ubah golongan SPP bulanan"], "isController": false}, {"data": [1.0, 500, 1500, "Hapus golongan SPP bulanan uji"], "isController": false}, {"data": [1.0, 500, 1500, "Hapus siswa uji"], "isController": false}, {"data": [1.0, 500, 1500, "Login bendahara"], "isController": false}, {"data": [1.0, 500, 1500, "Daftar golongan SPP"], "isController": false}, {"data": [1.0, 500, 1500, "Daftar kelas"], "isController": false}, {"data": [1.0, 500, 1500, "Ubah kelas uji"], "isController": false}, {"data": [1.0, 500, 1500, "Laporan sisa tagihan"], "isController": false}, {"data": [1.0, 500, 1500, "Hapus golongan SPP pengembangan uji"], "isController": false}, {"data": [1.0, 500, 1500, "Hapus kelas uji"], "isController": false}, {"data": [1.0, 500, 1500, "Tandai siswa lulus"], "isController": false}, {"data": [1.0, 500, 1500, "Buat golongan SPP pengembangan"], "isController": false}, {"data": [0.5, 500, 1500, "Buat siswa uji"], "isController": false}, {"data": [1.0, 500, 1500, "Aktifkan kembali siswa uji"], "isController": false}, {"data": [1.0, 500, 1500, "Baca sesi bendahara"], "isController": false}, {"data": [1.0, 500, 1500, "Filter pembayaran per siswa"], "isController": false}, {"data": [1.0, 500, 1500, "Buat kelas uji"], "isController": false}, {"data": [1.0, 500, 1500, "Buat golongan SPP tahunan"], "isController": false}]}, function(index, item){
        switch(index){
            case 0:
                item = item.toFixed(3);
                break;
            case 1:
            case 2:
                item = formatDuration(item);
                break;
        }
        return item;
    }, [[0, 0]], 3);

    // Create statistics table
    createTable($("#statisticsTable"), {"supportsControllersDiscrimination": true, "overall": {"data": ["Total", 28, 0, 0.0, 211.17857142857144, 2, 966, 131.0, 427.00000000000034, 812.549999999999, 966.0, 4.699563611950319, 2.4907424890902985, 1.934767329640819], "isController": false}, "titles": ["Label", "#Samples", "FAIL", "Error %", "Average", "Min", "Max", "Median", "90th pct", "95th pct", "99th pct", "Transactions/s", "Received", "Sent"], "items": [{"data": ["Detail siswa dan ringkasan tagihan", 1, 0, 0.0, 161.0, 161, 161, 161.0, 161.0, 161.0, 161.0, 6.211180124223602, 9.062014751552795, 2.2564052795031055], "isController": false}, {"data": ["Cari siswa", 1, 0, 0.0, 124.0, 124, 124, 124.0, 124.0, 124.0, 124.0, 8.064516129032258, 7.379347278225807, 3.0005670362903225], "isController": false}, {"data": ["Ubah pembayaran", 1, 0, 0.0, 378.0, 378, 378, 378.0, 378.0, 378.0, 378.0, 2.6455026455026456, 2.456907242063492, 1.224578373015873], "isController": false}, {"data": ["Hapus golongan SPP tahunan uji", 1, 0, 0.0, 121.0, 121, 121, 121.0, 121.0, 121.0, 121.0, 8.264462809917356, 0.8958548553719009, 3.1718104338842976], "isController": false}, {"data": ["Daftar pembayaran", 1, 0, 0.0, 84.0, 84, 84, 84.0, 84.0, 84.0, 84.0, 11.904761904761903, 10.044642857142856, 4.487537202380952], "isController": false}, {"data": ["Hapus pembayaran uji", 1, 0, 0.0, 83.0, 83, 83, 83.0, 83.0, 83.0, 83.0, 12.048192771084338, 1.3060052710843373, 4.741622740963855], "isController": false}, {"data": ["Ubah data siswa", 1, 0, 0.0, 625.0, 625, 625, 625.0, 625.0, 625.0, 625.0, 1.6, 1.1703125, 0.8359375], "isController": false}, {"data": ["Buat golongan SPP bulanan", 1, 0, 0.0, 166.0, 166, 166, 166.0, 166.0, 166.0, 166.0, 6.024096385542169, 1.8589984939759034, 2.8237951807228914], "isController": false}, {"data": ["Catat pembayaran bulanan", 1, 0, 0.0, 372.0, 372, 372, 372.0, 372.0, 372.0, 372.0, 2.688172043010753, 2.4807837701612905, 1.2837071572580645], "isController": false}, {"data": ["Logout", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 98.6328125, 193.359375], "isController": false}, {"data": ["Ubah golongan SPP bulanan", 1, 0, 0.0, 107.0, 107, 107, 107.0, 107.0, 107.0, 107.0, 9.345794392523365, 2.9205607476635516, 4.3078271028037385], "isController": false}, {"data": ["Hapus golongan SPP bulanan uji", 1, 0, 0.0, 119.0, 119, 119, 119.0, 119.0, 119.0, 119.0, 8.403361344537815, 0.9109112394957983, 3.2251181722689077], "isController": false}, {"data": ["Hapus siswa uji", 1, 0, 0.0, 98.0, 98, 98, 98.0, 98.0, 98.0, 98.0, 10.204081632653061, 1.1061065051020407, 3.9261798469387754], "isController": false}, {"data": ["Login bendahara", 1, 0, 0.0, 393.0, 393, 393, 393.0, 393.0, 393.0, 393.0, 2.544529262086514, 1.5505725190839694, 0.653526558524173], "isController": false}, {"data": ["Daftar golongan SPP", 1, 0, 0.0, 35.0, 35, 35, 35.0, 35.0, 35.0, 35.0, 28.57142857142857, 34.48660714285714, 10.267857142857142], "isController": false}, {"data": ["Daftar kelas", 1, 0, 0.0, 325.0, 325, 325, 325.0, 325.0, 325.0, 325.0, 3.076923076923077, 1.2920673076923077, 1.111778846153846], "isController": false}, {"data": ["Ubah kelas uji", 1, 0, 0.0, 82.0, 82, 82, 82.0, 82.0, 82.0, 82.0, 12.195121951219512, 3.2036013719512195, 5.2639100609756095], "isController": false}, {"data": ["Laporan sisa tagihan", 1, 0, 0.0, 138.0, 138, 138, 138.0, 138.0, 138.0, 138.0, 7.246376811594203, 5.441859148550725, 3.0499886775362315], "isController": false}, {"data": ["Hapus golongan SPP pengembangan uji", 1, 0, 0.0, 124.0, 124, 124, 124.0, 124.0, 124.0, 124.0, 8.064516129032258, 0.8741809475806451, 3.0950730846774195], "isController": false}, {"data": ["Hapus kelas uji", 1, 0, 0.0, 116.0, 116, 116, 116.0, 116.0, 116.0, 116.0, 8.620689655172413, 0.9344692887931034, 3.316945043103448], "isController": false}, {"data": ["Tandai siswa lulus", 1, 0, 0.0, 216.0, 216, 216, 216.0, 216.0, 216.0, 216.0, 4.62962962962963, 3.3863208912037037, 1.8943504050925926], "isController": false}, {"data": ["Buat golongan SPP pengembangan", 1, 0, 0.0, 155.0, 155, 155, 155.0, 155.0, 155.0, 155.0, 6.451612903225806, 2.066532258064516, 3.099798387096774], "isController": false}, {"data": ["Buat siswa uji", 1, 0, 0.0, 966.0, 966, 966, 966.0, 966.0, 966.0, 966.0, 1.0351966873706004, 1.2444600802277432, 0.5651122541407868], "isController": false}, {"data": ["Aktifkan kembali siswa uji", 1, 0, 0.0, 405.0, 405, 405, 405.0, 405.0, 405.0, 405.0, 2.4691358024691357, 1.8060378086419753, 1.0103202160493827], "isController": false}, {"data": ["Baca sesi bendahara", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 118.65234375, 181.640625], "isController": false}, {"data": ["Filter pembayaran per siswa", 1, 0, 0.0, 77.0, 77, 77, 77.0, 77.0, 77.0, 77.0, 12.987012987012989, 6.379362824675325, 4.89549512987013], "isController": false}, {"data": ["Buat kelas uji", 1, 0, 0.0, 295.0, 295, 295, 295.0, 295.0, 295.0, 295.0, 3.389830508474576, 1.0030455508474576, 1.479740466101695], "isController": false}, {"data": ["Buat golongan SPP tahunan", 1, 0, 0.0, 144.0, 144, 144, 144.0, 144.0, 144.0, 144.0, 6.944444444444444, 2.1565755208333335, 3.261990017361111], "isController": false}]}, function(index, item){
        switch(index){
            // Errors pct
            case 3:
                item = item.toFixed(2) + '%';
                break;
            // Mean
            case 4:
            // Mean
            case 7:
            // Median
            case 8:
            // Percentile 1
            case 9:
            // Percentile 2
            case 10:
            // Percentile 3
            case 11:
            // Throughput
            case 12:
            // Kbytes/s
            case 13:
            // Sent Kbytes/s
                item = item.toFixed(2);
                break;
        }
        return item;
    }, [[0, 0]], 0, summaryTableHeader);

    // Create error table
    createTable($("#errorsTable"), {"supportsControllersDiscrimination": false, "titles": ["Type of error", "Number of errors", "% in errors", "% in all samples"], "items": []}, function(index, item){
        switch(index){
            case 2:
            case 3:
                item = item.toFixed(2) + '%';
                break;
        }
        return item;
    }, [[1, 1]]);

        // Create top5 errors by sampler
    createTable($("#top5ErrorsBySamplerTable"), {"supportsControllersDiscrimination": false, "overall": {"data": ["Total", 28, 0, "", "", "", "", "", "", "", "", "", ""], "isController": false}, "titles": ["Sample", "#Samples", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors"], "items": [{"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}]}, function(index, item){
        return item;
    }, [[0, 0]], 0);

});
