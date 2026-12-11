+++
hidden = true          # remove this and searchHidden to list the calculator again
searchHidden = true
title = "Culvert and Canal Flow"
description = "Normal depth, velocity, friction loss and self-cleansing check for a rectangular culvert, plus a slope comparison."
layout = "tool"
tool = "culvert"
scripts = ["tools/hydrolib", "tools/hydroui"]
weight = 44
group = "Engineering"
icon = "🕳️"
hideMeta = true
ShowToc = false
comments = false
+++

Manning's equation for a rectangular section; the normal depth is solved numerically. Self-cleansing velocity from the ACI report and Chailly's formula. A preliminary-design aid only.

The starting values are an illustrative example. A red check on them only means that example is marginal at that point; it is not an error in the tool.
