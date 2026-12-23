
<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0"
    xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
    xmlns:sm="http://www.sitemaps.org/schemas/sitemap/0.9">

    <xsl:output method="html" encoding="UTF-8" indent="yes"/>

    <xsl:template match="/">
        <html>
        <head>
            <title>Hanswal Interiors Studio | XML Sitemap</title>
            <meta name="viewport" content="width=device-width, initial-scale=1"/>

            <style>
                * {
                    box-sizing: border-box;
                }

                body {
                    margin: 0;
                    padding: 40px 20px;
                    font-family: Arial, sans-serif;
                    background: #f5f5f5;
                    color: #333;
                }

                .container {
                    max-width: 1100px;
                    margin: auto;
                    background: #fff;
                    padding: 30px;
                    border-radius: 10px;
                    box-shadow: 0 3px 15px rgba(0,0,0,.07);
                }

                h1 {
                    margin-top: 0;
                    color: #222;
                }

                .subtitle {
                    color: #777;
                    margin-bottom: 25px;
                }

                .count {
                    display: inline-block;
                    padding: 8px 14px;
                    background: #eee;
                    border-radius: 5px;
                    margin-bottom: 20px;
                }

                table {
                    width: 100%;
                    border-collapse: collapse;
                    overflow-wrap: anywhere;
                }

                th, td {
                    text-align: left;
                    padding: 14px 12px;
                    border-bottom: 1px solid #eee;
                }

                th {
                    background: #f5f5f5;
                }

                a {
                    color: #87694c;
                    text-decoration: none;
                }

                a:hover {
                    text-decoration: underline;
                }

                @media(max-width: 650px) {
                    body {
                        padding: 15px 8px;
                    }

                    .container {
                        padding: 15px;
                    }

                    th, td {
                        padding: 10px 5px;
                        font-size: 12px;
                    }
                }
            </style>
        </head>

        <body>
            <div class="container">

                <h1>Hanswal Interiors Studio</h1>

                <p class="subtitle">
                    XML Sitemap - Website URL Directory
                </p>

                <div class="count">
                    Total URLs:
                    <xsl:value-of select="count(sm:urlset/sm:url)"/>
                </div>

                <table>
                    <thead>
                        <tr>
                            <th>Website URL</th>
                            <th>Last Modified</th>
                            <th>Priority</th>
                        </tr>
                    </thead>

                    <tbody>
                        <xsl:for-each select="sm:urlset/sm:url">
                            <tr>
                                <td>
                                    <a>
                                        <xsl:attribute name="href">
                                            <xsl:value-of select="sm:loc"/>
                                        </xsl:attribute>
                                        <xsl:value-of select="sm:loc"/>
                                    </a>
                                </td>

                                <td>
                                    <xsl:value-of select="sm:lastmod"/>
                                </td>

                                <td>
                                    <xsl:value-of select="sm:priority"/>
                                </td>
                            </tr>
                        </xsl:for-each>
                    </tbody>
                </table>

            </div>
        </body>
        </html>
    </xsl:template>

</xsl:stylesheet>
